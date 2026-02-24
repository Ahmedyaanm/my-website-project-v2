import { z } from "zod";
import { COOKIE_NAME } from "@shared/const";
import { getSessionCookieOptions } from "./_core/cookies";
import { systemRouter } from "./_core/systemRouter";
import { publicProcedure, router, protectedProcedure } from "./_core/trpc";
import {
  createApplication,
  getApplicationById,
  getApplications,
  updateApplicationStatus,
  updateApplicationScore,
  updateApplicationAdminReview,
  getRankedApplications,
  getAdminByUsername,
  getAdminById,
  createAdminLog,
  createNotification,
  getAnalyticsForDateRange,
} from "./db";
import {
  scoreApplicationResponse,
  calculateOverallScore,
} from "./ai-scoring";
import { hashPassword, verifyPassword } from "./auth-utils";
import { notifyOwner } from "./_core/notification";

// ============ Admin Auth Router ============

const adminAuthRouter = router({
  login: publicProcedure
    .input(
      z.object({
        username: z.string().min(3).max(128),
        password: z.string().min(8),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const admin = await getAdminByUsername(input.username);

        if (!admin || !verifyPassword(input.password, admin.passwordHash)) {
          return {
            success: false,
            error: "Invalid username or password",
          };
        }

        if (!admin.isActive) {
          return {
            success: false,
            error: "Admin account is inactive",
          };
        }

        // Create session
        const sessionToken = Buffer.from(
          JSON.stringify({
            adminId: admin.id,
            username: admin.username,
            role: admin.role,
            timestamp: Date.now(),
          })
        ).toString("base64");

        const cookieOptions = getSessionCookieOptions(ctx.req);
        ctx.res.cookie("admin_session", sessionToken, {
          ...cookieOptions,
          maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });

        return {
          success: true,
          admin: {
            id: admin.id,
            username: admin.username,
            fullName: admin.fullName,
            role: admin.role,
            email: admin.email,
          },
        };
      } catch (error) {
        console.error("Admin login error:", error);
        return {
          success: false,
          error: "Login failed",
        };
      }
    }),

  logout: publicProcedure.mutation(({ ctx }) => {
    const cookieOptions = getSessionCookieOptions(ctx.req);
    ctx.res.clearCookie("admin_session", { ...cookieOptions, maxAge: -1 });
    return { success: true };
  }),

  getSession: publicProcedure.query(({ ctx }) => {
    const sessionCookie = ctx.req.headers.cookie
      ?.split(";")
      .find((c) => c.trim().startsWith("admin_session="));

    if (!sessionCookie) {
      return null;
    }

    try {
      const token = sessionCookie.split("=")[1];
      const decoded = JSON.parse(Buffer.from(token, "base64").toString());
      return {
        adminId: decoded.adminId,
        username: decoded.username,
        role: decoded.role,
      };
    } catch {
      return null;
    }
  }),
});

// ============ Applications Router ============

const applicationsRouter = router({
  submit: publicProcedure
    .input(
      z.object({
        discordUsername: z.string().min(1).max(128),
        minecraftUsername: z.string().min(1).max(128),
        age: z.number().int().min(13).max(120),
        role: z.enum(["developer", "staff"]),
        yearsOfExperience: z.number().int().min(0).max(70),
        currentPosition: z.string().optional(),
        technicalSkills: z.string().optional(),
        softSkills: z.string().optional(),
        dailyAvailability: z.number().int().min(0).max(24),
        staffQuestion1: z.string().min(5).optional().transform(v => v || ''),
        staffQuestion2: z.string().min(5).optional().transform(v => v || ''),
        staffQuestion3: z.string().min(5).optional().transform(v => v || ''),
        staffQuestion4: z.string().min(5).optional().transform(v => v || ''),
        devQuestion1: z.string().min(5).optional().transform(v => v || ''),
        devQuestion2: z.string().min(5).optional().transform(v => v || ''),
        devQuestion3: z.string().min(5).optional().transform(v => v || ''),
        devQuestion4: z.string().min(5).optional().transform(v => v || ''),
        personalityQuestion1: z.string().min(5).optional().transform(v => v || ''),
        personalityQuestion2: z.string().min(5).optional().transform(v => v || ''),
        portfolioUrl: z.string().url().optional().or(z.literal('')),
        githubUrl: z.string().url().optional().or(z.literal('')),
      })
    )
    .mutation(async ({ input }) => {
      try {
        // Create application
        const assessmentResponses: Record<string, string> = {
          staffQuestion1: input.staffQuestion1,
          staffQuestion2: input.staffQuestion2,
          staffQuestion3: input.staffQuestion3,
          staffQuestion4: input.staffQuestion4,
          devQuestion1: input.devQuestion1,
          devQuestion2: input.devQuestion2,
          devQuestion3: input.devQuestion3,
          devQuestion4: input.devQuestion4,
          personalityQuestion1: input.personalityQuestion1,
          personalityQuestion2: input.personalityQuestion2,
        };

        const result = await createApplication({
          firstName: input.discordUsername.split("#")[0] || input.discordUsername,
          lastName: input.minecraftUsername,
          email: `${input.discordUsername}@minecraft.local`,
          phone: "0",
          location: input.minecraftUsername,
          role: input.role,
          yearsOfExperience: input.yearsOfExperience,
          currentPosition: input.currentPosition,
          technicalSkills: input.technicalSkills,
          softSkills: input.softSkills,
          assessmentResponses: JSON.stringify(assessmentResponses),
          resumeUrl: input.portfolioUrl,
          portfolioUrl: input.portfolioUrl,
          videoUrl: input.githubUrl,
        });

        // Score with AI
        const scoringResult = await scoreApplicationResponse(
          assessmentResponses,
          input.role
        );

        // Update application with AI score
        const appId = (result as any)[0];
        await updateApplicationScore(
          appId,
          scoringResult.score,
          scoringResult.recommendation,
          JSON.stringify({
            analysis: scoringResult.analysis,
            strengths: scoringResult.strengths,
            weaknesses: scoringResult.weaknesses,
            metrics: scoringResult.metrics,
          })
        );

        // Notify owner
        await notifyOwner({
          title: "New Application Submitted",
          content: `${input.discordUsername} (${input.minecraftUsername}) applied for ${input.role} position with AI score: ${scoringResult.score}/100`,
        });

        return {
          success: true,
          applicationId: appId,
          aiScore: scoringResult.score,
          recommendation: scoringResult.recommendation,
        };
      } catch (error) {
        console.error("Error submitting application:", error);
        return {
          success: false,
          error: "Failed to submit application",
        };
      }
    }),

  list: publicProcedure
    .input(
      z.object({
        status: z.enum(["pending", "accepted", "rejected"]).optional(),
        role: z.enum(["developer", "staff"]).optional(),
        limit: z.number().int().min(1).max(100).default(50),
        offset: z.number().int().min(0).default(0),
      })
    )
    .query(async ({ input }) => {
      try {
        const applications = await getApplications({
          status: input.status,
          role: input.role,
          limit: input.limit,
          offset: input.offset,
        });
        return { success: true, applications };
      } catch (error) {
        console.error("Error fetching applications:", error);
        return { success: false, applications: [] };
      }
    }),

  getById: publicProcedure
    .input(z.object({ id: z.number().int() }))
    .query(async ({ input }) => {
      try {
        const application = await getApplicationById(input.id);
        return { success: true, application };
      } catch (error) {
        console.error("Error fetching application:", error);
        return { success: false, application: null };
      }
    }),

  updateStatus: publicProcedure
    .input(
      z.object({
        id: z.number().int(),
        status: z.enum(["pending", "accepted", "rejected"]),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await updateApplicationStatus(input.id, input.status);
        return { success: true };
      } catch (error) {
        console.error("Error updating application status:", error);
        return { success: false };
      }
    }),

  getRanked: publicProcedure
    .input(
      z.object({
        role: z.enum(["developer", "staff"]).optional(),
        limit: z.number().int().min(1).max(100).default(20),
      })
    )
    .query(async ({ input }) => {
      try {
        const applications = await getRankedApplications(input.limit);
        return { success: true, applications };
      } catch (error) {
        console.error("Error fetching ranked applications:", error);
        return { success: false, applications: [] };
      }
    }),
});

// ============ Analytics Router ============

const analyticsRouter = router({
  getStats: publicProcedure
    .input(
      z.object({
        days: z.number().int().min(1).max(365).default(30),
      })
    )
    .query(async ({ input }) => {
      try {
        const endDate = new Date();
        const startDate = new Date(endDate.getTime() - input.days * 24 * 60 * 60 * 1000);
        const stats = await getAnalyticsForDateRange(startDate, endDate);
        return { success: true, stats };
      } catch (error) {
        console.error("Error fetching analytics:", error);
        return { success: false, stats: null };
      }
    }),
});

// ============ Main Router ============

export const appRouter = router({
  system: systemRouter,
  auth: router({
    me: publicProcedure.query((opts) => opts.ctx.user),
    logout: publicProcedure.mutation(({ ctx }) => {
      const cookieOptions = getSessionCookieOptions(ctx.req);
      ctx.res.clearCookie(COOKIE_NAME, { ...cookieOptions, maxAge: -1 });
      return {
        success: true,
      } as const;
    }),
  }),
  admin: adminAuthRouter,
  applications: applicationsRouter,
  analytics: analyticsRouter,
});

export type AppRouter = typeof appRouter;
