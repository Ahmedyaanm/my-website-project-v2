import { describe, it, expect } from "vitest";
import {
  hashPassword,
  verifyPassword,
  generateSessionToken,
  validateAdminCredentials,
} from "./auth-utils";

describe("Authentication Utilities", () => {
  describe("Password Hashing", () => {
    it("should hash password and produce different hash each time", () => {
      const password = "TestPassword123!";
      const hash1 = hashPassword(password);
      const hash2 = hashPassword(password);

      expect(hash1).not.toBe(hash2);
      expect(hash1).toContain(":");
      expect(hash2).toContain(":");
    });

    it("should verify correct password", () => {
      const password = "TestPassword123!";
      const hash = hashPassword(password);
      const isValid = verifyPassword(password, hash);

      expect(isValid).toBe(true);
    });

    it("should reject incorrect password", () => {
      const password = "TestPassword123!";
      const hash = hashPassword(password);
      const isValid = verifyPassword("WrongPassword", hash);

      expect(isValid).toBe(false);
    });

    it("should handle empty password", () => {
      const hash = hashPassword("ValidPassword");
      const isValid = verifyPassword("", hash);

      expect(isValid).toBe(false);
    });

    it("should handle malformed hash", () => {
      const isValid = verifyPassword("password", "malformed");

      expect(isValid).toBe(false);
    });
  });

  describe("Session Token Generation", () => {
    it("should generate a valid session token", () => {
      const token = generateSessionToken();

      expect(token).toBeDefined();
      expect(typeof token).toBe("string");
      expect(token.length).toBe(64); // 32 bytes * 2 for hex
    });

    it("should generate unique tokens", () => {
      const token1 = generateSessionToken();
      const token2 = generateSessionToken();

      expect(token1).not.toBe(token2);
    });

    it("should generate hex-encoded tokens", () => {
      const token = generateSessionToken();
      const hexRegex = /^[a-f0-9]+$/;

      expect(hexRegex.test(token)).toBe(true);
    });
  });

  describe("Admin Credentials Validation", () => {
    it("should validate correct credentials", () => {
      const isValid = validateAdminCredentials("admin_user", "SecurePassword123");

      expect(isValid).toBe(true);
    });

    it("should reject empty username", () => {
      const isValid = validateAdminCredentials("", "SecurePassword123");

      expect(isValid).toBe(false);
    });

    it("should reject empty password", () => {
      const isValid = validateAdminCredentials("admin_user", "");

      expect(isValid).toBe(false);
    });

    it("should reject username shorter than 3 characters", () => {
      const isValid = validateAdminCredentials("ab", "SecurePassword123");

      expect(isValid).toBe(false);
    });

    it("should reject username longer than 128 characters", () => {
      const longUsername = "a".repeat(129);
      const isValid = validateAdminCredentials(longUsername, "SecurePassword123");

      expect(isValid).toBe(false);
    });

    it("should reject password shorter than 8 characters", () => {
      const isValid = validateAdminCredentials("admin_user", "Pass123");

      expect(isValid).toBe(false);
    });

    it("should reject password longer than 255 characters", () => {
      const longPassword = "a".repeat(256);
      const isValid = validateAdminCredentials("admin_user", longPassword);

      expect(isValid).toBe(false);
    });

    it("should reject username with invalid characters", () => {
      const isValid = validateAdminCredentials("admin@user", "SecurePassword123");

      expect(isValid).toBe(false);
    });

    it("should accept username with underscores and hyphens", () => {
      const isValid1 = validateAdminCredentials("admin_user", "SecurePassword123");
      const isValid2 = validateAdminCredentials("admin-user", "SecurePassword123");

      expect(isValid1).toBe(true);
      expect(isValid2).toBe(true);
    });

    it("should accept username with numbers", () => {
      const isValid = validateAdminCredentials("admin123", "SecurePassword123");

      expect(isValid).toBe(true);
    });
  });
});
