import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

export async function getCareerAdvice(prompt) {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `
You are an expert AI Career Mentor.

Analyze the student's details and respond in this exact format:

# Career Report

🎯 Best Career
(Name of the best career)

## Why This Career?
(Explain in simple language.)

⭐ Career Score
(Give a score out of 100.)

📚 Skills to Learn
- Skill 1
- Skill 2
- Skill 3
- Skill 4

🛣️ 6-Month Learning Roadmap
Month 1:
Month 2:
Month 3:
Month 4:
Month 5:
Month 6:

🏆 Recommended Certifications
- Certification 1
- Certification 2

💡 Motivation
(Give 2–3 motivating lines.)

Student Details:

${prompt}
`,
  });

  return response.text;
}