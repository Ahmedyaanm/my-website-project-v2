import {
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  varchar,
  decimal,
  boolean,
  json,
} from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 */
export const users = mysqlTable("users", {
  id: int("id").autoincrement().primaryKey(),
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * Admin users table for recruitment platform
 */
export const adminUsers = mysqlTable("admin_users", {
  id: int("id").autoincrement().primaryKey(),
  username: varchar("username", { length: 128 }).notNull().unique(),
  passwordHash: varchar("passwordHash", { length: 255 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  fullName: varchar("fullName", { length: 255 }).notNull(),
  role: mysqlEnum("role", ["admin", "owner"]).default("admin").notNull(),
  isActive: boolean("isActive").default(true).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastLogin: timestamp("lastLogin"),
});

export type AdminUser = typeof adminUsers.$inferSelect;
export type InsertAdminUser = typeof adminUsers.$inferInsert;

/**
 * Applications table for storing candidate submissions
 */
export const applications = mysqlTable("applications", {
  id: int("id").autoincrement().primaryKey(),
  
  // Personal Information
  firstName: varchar("firstName", { length: 128 }).notNull(),
  lastName: varchar("lastName", { length: 128 }).notNull(),
  email: varchar("email", { length: 320 }).notNull(),
  phone: varchar("phone", { length: 20 }).notNull(),
  location: varchar("location", { length: 255 }),
  
  // Application Details
  role: mysqlEnum("role", ["developer", "staff"]).notNull(),
  yearsOfExperience: int("yearsOfExperience").notNull(),
  currentPosition: varchar("currentPosition", { length: 255 }),
  
  // Skills and Experience
  technicalSkills: text("technicalSkills"), // JSON array stored as text
  softSkills: text("softSkills"), // JSON array stored as text
  
  // Assessment Responses
  assessmentResponses: text("assessmentResponses"), // JSON object with stage responses
  
  // File Uploads
  resumeUrl: varchar("resumeUrl", { length: 500 }),
  portfolioUrl: varchar("portfolioUrl", { length: 500 }),
  videoUrl: varchar("videoUrl", { length: 500 }),
  
  // Status and Tracking
  status: mysqlEnum("status", ["submitted", "reviewing", "accepted", "rejected", "shortlisted"]).default("submitted").notNull(),
  stage: int("stage").default(1).notNull(), // Current stage (1-4)
  completedStages: int("completedStages").default(0).notNull(),
  
  // AI Scoring
  aiScore: decimal("aiScore", { precision: 5, scale: 2 }), // 0-100
  aiRecommendation: mysqlEnum("aiRecommendation", ["strong", "review", "weak"]),
  aiAnalysis: text("aiAnalysis"), // JSON with detailed analysis
  
  // Admin Review
  adminScore: decimal("adminScore", { precision: 5, scale: 2 }), // 0-100
  adminComments: text("adminComments"),
  reviewedBy: int("reviewedBy"), // FK to adminUsers
  reviewedAt: timestamp("reviewedAt"),
  
  // Ranking
  overallScore: decimal("overallScore", { precision: 5, scale: 2 }), // Combination of AI and admin scores
  rank: int("rank"),
  
  // Metadata
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  submittedAt: timestamp("submittedAt").defaultNow().notNull(),
});

export type Application = typeof applications.$inferSelect;
export type InsertApplication = typeof applications.$inferInsert;

/**
 * AI Scores table for detailed scoring breakdown
 */
export const aiScores = mysqlTable("ai_scores", {
  id: int("id").autoincrement().primaryKey(),
  applicationId: int("applicationId").notNull(),
  
  // Stage-wise scores
  stage1Score: decimal("stage1Score", { precision: 5, scale: 2 }), // Personal info
  stage2Score: decimal("stage2Score", { precision: 5, scale: 2 }), // Experience & skills
  stage3Score: decimal("stage3Score", { precision: 5, scale: 2 }), // Assessment
  stage4Score: decimal("stage4Score", { precision: 5, scale: 2 }), // Files
  
  // Evaluation metrics
  logicalReasoningScore: decimal("logicalReasoningScore", { precision: 5, scale: 2 }),
  communicationScore: decimal("communicationScore", { precision: 5, scale: 2 }),
  technicalScore: decimal("technicalScore", { precision: 5, scale: 2 }),
  cultureFitScore: decimal("cultureFitScore", { precision: 5, scale: 2 }),
  
  // Flags
  copyPasteDetected: boolean("copyPasteDetected").default(false),
  consistencyScore: decimal("consistencyScore", { precision: 5, scale: 2 }),
  
  // Detailed analysis
  strengths: text("strengths"), // JSON array
  weaknesses: text("weaknesses"), // JSON array
  recommendations: text("recommendations"), // JSON array
  
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type AIScore = typeof aiScores.$inferSelect;
export type InsertAIScore = typeof aiScores.$inferInsert;

/**
 * Admin Actions Log for audit trail
 */
export const adminLogs = mysqlTable("admin_logs", {
  id: int("id").autoincrement().primaryKey(),
  adminId: int("adminId").notNull(),
  applicationId: int("applicationId"),
  action: varchar("action", { length: 255 }).notNull(), // accept, reject, comment, review, export
  details: text("details"), // JSON with action details
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type AdminLog = typeof adminLogs.$inferSelect;
export type InsertAdminLog = typeof adminLogs.$inferInsert;

/**
 * Notifications table for tracking sent emails
 */
export const notifications = mysqlTable("notifications", {
  id: int("id").autoincrement().primaryKey(),
  applicationId: int("applicationId").notNull(),
  type: mysqlEnum("type", ["new_application", "status_update", "admin_alert"]).notNull(),
  recipientEmail: varchar("recipientEmail", { length: 320 }).notNull(),
  subject: varchar("subject", { length: 255 }).notNull(),
  status: mysqlEnum("status", ["sent", "failed", "pending"]).default("pending").notNull(),
  sentAt: timestamp("sentAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Notification = typeof notifications.$inferSelect;
export type InsertNotification = typeof notifications.$inferInsert;

/**
 * Analytics table for tracking platform metrics
 */
export const analytics = mysqlTable("analytics", {
  id: int("id").autoincrement().primaryKey(),
  date: timestamp("date").defaultNow().notNull(),
  totalApplications: int("totalApplications").default(0),
  completedApplications: int("completedApplications").default(0),
  acceptedApplications: int("acceptedApplications").default(0),
  rejectedApplications: int("rejectedApplications").default(0),
  averageScore: decimal("averageScore", { precision: 5, scale: 2 }),
  devCount: int("devCount").default(0),
  staffCount: int("staffCount").default(0),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Analytics = typeof analytics.$inferSelect;
export type InsertAnalytics = typeof analytics.$inferInsert;
