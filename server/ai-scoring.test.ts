import { describe, it, expect, vi } from "vitest";
import {
  calculateOverallScore,
  detectCopyPaste,
} from "./ai-scoring";

describe("AI Scoring Functions", () => {
  describe("calculateOverallScore", () => {
    it("should return AI score when admin score is not provided", () => {
      const result = calculateOverallScore(85);
      expect(result).toBe(85);
    });

    it("should calculate weighted average with 60% AI and 40% admin", () => {
      const result = calculateOverallScore(80, 90);
      // 80 * 0.6 + 90 * 0.4 = 48 + 36 = 84
      expect(result).toBe(84);
    });

    it("should handle edge cases with 0 scores", () => {
      const result = calculateOverallScore(0, 100);
      // 0 * 0.6 + 100 * 0.4 = 40
      expect(result).toBe(40);
    });

    it("should handle edge cases with 100 scores", () => {
      const result = calculateOverallScore(100, 100);
      expect(result).toBe(100);
    });

    it("should round to nearest integer", () => {
      const result = calculateOverallScore(85.5, 90.5);
      // 85.5 * 0.6 + 90.5 * 0.4 = 51.3 + 36.2 = 87.5 -> 88
      expect(result).toBe(88);
    });
  });

  describe("detectCopyPaste", () => {
    it("should return false for short text", () => {
      const result = detectCopyPaste("Short text");
      expect(result).toBe(false);
    });

    it("should return false for normal text", () => {
      const text = `I solved a complex problem by breaking it down into smaller parts.
First, I analyzed the requirements carefully.
Then, I designed a solution that was scalable and maintainable.
Finally, I implemented and tested the solution thoroughly.`;
      const result = detectCopyPaste(text);
      expect(result).toBe(false);
    });

    it("should detect repeated lines", () => {
      const text = `This is a repeated line.
This is a repeated line.
This is a repeated line.
This is a repeated line.`;
      const result = detectCopyPaste(text);
      expect(result).toBe(true);
    });

    it("should detect high repetition of similar lines", () => {
      const repeatedLine = "I am a professional developer.";
      const lines = Array(10).fill(repeatedLine);
      const text = lines.join("\n");
      const result = detectCopyPaste(text);
      expect(result).toBe(true);
    });

    it("should handle empty lines correctly", () => {
      const text = `Line 1

Line 2

Line 3`;
      const result = detectCopyPaste(text);
      expect(result).toBe(false);
    });
  });
});
