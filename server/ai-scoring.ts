import { invokeLLM } from "./_core/llm";

export interface ScoringResult {
  score: number;
  recommendation: "strong" | "review" | "weak";
  analysis: string;
  strengths: string[];
  weaknesses: string[];
  metrics: {
    logicalReasoningScore: number;
    communicationScore: number;
    technicalScore: number;
    cultureFitScore: number;
    consistencyScore: number;
  };
}

export async function scoreApplicationResponse(
  responses: Record<string, string>,
  role: "developer" | "staff"
): Promise<ScoringResult> {
  const systemPrompt = `You are an expert recruitment AI evaluator. Analyze the candidate's responses and provide a detailed assessment.
  
  For DEVELOPER roles, focus on: technical problem-solving, code logic, system design thinking, and debugging approach.
  For STAFF roles, focus on: leadership potential, communication clarity, decision-making, conflict resolution, and team dynamics.
  
  Evaluate the following metrics on a scale of 0-100:
  - Logical Reasoning: Quality of thought process and problem-solving approach
  - Communication: Clarity, articulation, and ability to explain concepts
  - Technical (Dev) / Soft Skills (Staff): Role-specific competencies
  - Culture Fit: Alignment with team values, maturity, and professionalism
  - Consistency: Coherence across responses, no contradictions
  
  Return a JSON response with the exact structure specified.`;

  const userPrompt = `Please evaluate this candidate's responses for a ${role} position:
  
  ${Object.entries(responses)
    .map(([key, value]) => `${key}:\n${value}`)
    .join("\n\n")}
  
  Provide your assessment in the following JSON format:
  {
    "score": <0-100>,
    "recommendation": "<strong|review|weak>",
    "analysis": "<detailed analysis paragraph>",
    "strengths": ["<strength1>", "<strength2>", "<strength3>"],
    "weaknesses": ["<weakness1>", "<weakness2>"],
    "metrics": {
      "logicalReasoningScore": <0-100>,
      "communicationScore": <0-100>,
      "technicalScore": <0-100>,
      "cultureFitScore": <0-100>,
      "consistencyScore": <0-100>
    }
  }`;

  try {
    const response = await invokeLLM({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "scoring_result",
          strict: true,
          schema: {
            type: "object",
            properties: {
              score: { type: "number", description: "Overall score 0-100" },
              recommendation: {
                type: "string",
                enum: ["strong", "review", "weak"],
              },
              analysis: { type: "string" },
              strengths: {
                type: "array",
                items: { type: "string" },
              },
              weaknesses: {
                type: "array",
                items: { type: "string" },
              },
              metrics: {
                type: "object",
                properties: {
                  logicalReasoningScore: { type: "number" },
                  communicationScore: { type: "number" },
                  technicalScore: { type: "number" },
                  cultureFitScore: { type: "number" },
                  consistencyScore: { type: "number" },
                },
                required: [
                  "logicalReasoningScore",
                  "communicationScore",
                  "technicalScore",
                  "cultureFitScore",
                  "consistencyScore",
                ],
              },
            },
            required: [
              "score",
              "recommendation",
              "analysis",
              "strengths",
              "weaknesses",
              "metrics",
            ],
          },
        },
      },
    });

    if (
      !response.choices ||
      !response.choices[0] ||
      !response.choices[0].message ||
      !response.choices[0].message.content
    ) {
      throw new Error("Invalid LLM response structure");
    }

    const content = response.choices[0].message.content;
    const contentStr = typeof content === 'string' ? content : JSON.stringify(content);
    const parsedResult = JSON.parse(contentStr);

    return {
      score: Math.min(100, Math.max(0, parsedResult.score)),
      recommendation: parsedResult.recommendation,
      analysis: parsedResult.analysis,
      strengths: parsedResult.strengths || [],
      weaknesses: parsedResult.weaknesses || [],
      metrics: {
        logicalReasoningScore: Math.min(
          100,
          Math.max(0, parsedResult.metrics.logicalReasoningScore)
        ),
        communicationScore: Math.min(
          100,
          Math.max(0, parsedResult.metrics.communicationScore)
        ),
        technicalScore: Math.min(
          100,
          Math.max(0, parsedResult.metrics.technicalScore)
        ),
        cultureFitScore: Math.min(
          100,
          Math.max(0, parsedResult.metrics.cultureFitScore)
        ),
        consistencyScore: Math.min(
          100,
          Math.max(0, parsedResult.metrics.consistencyScore)
        ),
      },
    };
  } catch (error) {
    console.error("Error scoring application:", error);
    throw new Error("Failed to score application with AI");
  }
}

export function calculateOverallScore(
  aiScore: number,
  adminScore?: number
): number {
  if (!adminScore) {
    return aiScore;
  }
  // Weighted average: 60% AI score, 40% admin score
  return Math.round(aiScore * 0.6 + adminScore * 0.4);
}

export function detectCopyPaste(text: string): boolean {
  // Simple heuristic: check for repeated phrases, common templates
  const lines = text.split("\n").filter((l) => l.trim().length > 0);

  if (lines.length < 3) return false;

  // Check for repeated lines
  const lineSet = new Set(lines);
  if (lineSet.size < lines.length * 0.7) {
    return true;
  }

  // Check for suspiciously perfect formatting
  const perfectFormatting = lines.filter(
    (l) => l.match(/^[A-Z][a-z]+.*[.!?]$/g)
  ).length;
  if (perfectFormatting > lines.length * 0.8) {
    return true;
  }

  return false;
}
