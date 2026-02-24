import { eq, desc, and, gte, lte } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import {
  InsertUser,
  users,
  adminUsers,
  applications,
  aiScores,
  adminLogs,
  notifications,
  analytics,
} from "../drizzle/schema";
import { ENV } from "./_core/env";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = "admin";
      updateSet.role = "admin";
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db
    .select()
    .from(users)
    .where(eq(users.openId, openId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ Admin Users ============

export async function getAdminByUsername(username: string) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.username, username))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getAdminById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(adminUsers)
    .where(eq(adminUsers.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function createAdminUser(data: {
  username: string;
  passwordHash: string;
  email: string;
  fullName: string;
  role: "admin" | "owner";
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(adminUsers).values(data);
  return result;
}

// ============ Applications ============

export async function createApplication(data: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  location?: string;
  role: "developer" | "staff";
  yearsOfExperience: number;
  currentPosition?: string;
  technicalSkills?: string;
  softSkills?: string;
  assessmentResponses?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  videoUrl?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const result = await db.insert(applications).values({
    ...data,
    status: "submitted",
    stage: 1,
    completedStages: 0,
  });

  return result;
}

export async function getApplicationById(id: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(applications)
    .where(eq(applications.id, id))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

export async function getApplications(filters?: {
  status?: string;
  role?: string;
  minScore?: number;
  maxScore?: number;
  limit?: number;
  offset?: number;
}) {
  const db = await getDb();
  if (!db) return [];

  const conditions = [];

  if (filters?.status) {
    conditions.push(eq(applications.status, filters.status as any));
  }
  if (filters?.role) {
    conditions.push(eq(applications.role, filters.role as any));
  }
  if (filters?.minScore !== undefined) {
    conditions.push(gte(applications.aiScore, filters.minScore.toString()));
  }
  if (filters?.maxScore !== undefined) {
    conditions.push(lte(applications.aiScore, filters.maxScore.toString()));
  }

  const whereClause = conditions.length > 0 ? and(...conditions) : undefined;
  
  const query = db
    .select()
    .from(applications)
    .where(whereClause)
    .orderBy(desc(applications.createdAt))
    .limit(filters?.limit || 100)
    .offset(filters?.offset || 0);

  return await query;
}

export async function updateApplicationStatus(
  id: number,
  status: string,
  updates?: Record<string, any>
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(applications)
    .set({
      status: status as any,
      ...updates,
      updatedAt: new Date(),
    })
    .where(eq(applications.id, id));
}

export async function updateApplicationScore(
  id: number,
  aiScore: number,
  recommendation: "strong" | "review" | "weak",
  analysis: string
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(applications)
    .set({
      aiScore: aiScore as any,
      aiRecommendation: recommendation,
      aiAnalysis: analysis,
      updatedAt: new Date(),
    })
    .where(eq(applications.id, id));
}

export async function updateApplicationAdminReview(
  id: number,
  adminScore: number,
  comments: string,
  adminId: number
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(applications)
    .set({
      adminScore: adminScore as any,
      adminComments: comments,
      reviewedBy: adminId,
      reviewedAt: new Date(),
      updatedAt: new Date(),
    })
    .where(eq(applications.id, id));
}

export async function getRankedApplications(limit?: number) {
  const db = await getDb();
  if (!db) return [];

  const query = db
    .select()
    .from(applications)
    .where(eq(applications.status, "submitted"))
    .orderBy(desc(applications.overallScore))
    .limit(limit || 100);

  return await query;
}

// ============ AI Scores ============

export async function createAIScore(data: {
  applicationId: number;
  stage1Score?: number;
  stage2Score?: number;
  stage3Score?: number;
  stage4Score?: number;
  logicalReasoningScore?: number;
  communicationScore?: number;
  technicalScore?: number;
  cultureFitScore?: number;
  copyPasteDetected?: boolean;
  consistencyScore?: number;
  strengths?: string;
  weaknesses?: string;
  recommendations?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  const insertData: any = {};
  Object.entries(data).forEach(([key, value]) => {
    if (value !== undefined) {
      insertData[key] = value;
    }
  });

  return await db.insert(aiScores).values(insertData);
}

export async function getAIScoreByApplicationId(applicationId: number) {
  const db = await getDb();
  if (!db) return undefined;

  const result = await db
    .select()
    .from(aiScores)
    .where(eq(aiScores.applicationId, applicationId))
    .limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ Admin Logs ============

export async function createAdminLog(data: {
  adminId: number;
  applicationId?: number;
  action: string;
  details?: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(adminLogs).values(data);
}

export async function getAdminLogs(applicationId?: number, limit?: number) {
  const db = await getDb();
  if (!db) return [];

  const query = db
    .select()
    .from(adminLogs)
    .where(applicationId ? eq(adminLogs.applicationId, applicationId) : undefined)
    .orderBy(desc(adminLogs.createdAt))
    .limit(limit || 100);

  return await query;
}

// ============ Notifications ============

export async function createNotification(data: {
  applicationId: number;
  type: "new_application" | "status_update" | "admin_alert";
  recipientEmail: string;
  subject: string;
}) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(notifications).values({
    ...data,
    status: "pending",
  });
}

export async function updateNotificationStatus(
  id: number,
  status: "sent" | "failed"
) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db
    .update(notifications)
    .set({
      status,
      sentAt: new Date(),
    })
    .where(eq(notifications.id, id));
}

export async function getPendingNotifications() {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(notifications)
    .where(eq(notifications.status, "pending"))
    .orderBy(notifications.createdAt);
}

// ============ Analytics ============

export async function updateDailyAnalytics(date: Date, data: Record<string, any>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");

  return await db.insert(analytics).values({
    date,
    ...data,
  });
}

export async function getAnalyticsForDateRange(startDate: Date, endDate: Date) {
  const db = await getDb();
  if (!db) return [];

  return await db
    .select()
    .from(analytics)
    .where(
      and(
        gte(analytics.date, startDate),
        lte(analytics.date, endDate)
      )
    )
    .orderBy(analytics.date);
}
