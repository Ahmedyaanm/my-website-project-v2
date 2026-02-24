import crypto from "crypto";

/**
 * Hash password using PBKDF2
 */
export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto
    .pbkdf2Sync(password, salt, 1000, 64, "sha512")
    .toString("hex");
  return `${salt}:${hash}`;
}

/**
 * Verify password against hash
 */
export function verifyPassword(password: string, hash: string): boolean {
  try {
    const [salt, storedHash] = hash.split(":");
    if (!salt || !storedHash) return false;

    const computedHash = crypto
      .pbkdf2Sync(password, salt, 1000, 64, "sha512")
      .toString("hex");

    return computedHash === storedHash;
  } catch (error) {
    console.error("Error verifying password:", error);
    return false;
  }
}

/**
 * Generate a secure session token
 */
export function generateSessionToken(): string {
  return crypto.randomBytes(32).toString("hex");
}

/**
 * Validate admin credentials
 */
export function validateAdminCredentials(
  username: string,
  password: string
): boolean {
  // Basic validation
  if (!username || !password) return false;
  if (username.length < 3 || username.length > 128) return false;
  if (password.length < 8 || password.length > 255) return false;

  // Username should be alphanumeric with optional underscores/hyphens
  if (!/^[a-zA-Z0-9_-]+$/.test(username)) return false;

  return true;
}
