import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  process.env.NEXT_PUBLIC_GEMINI_API_KEY as string
);

export async function generatePoem(imageBase64: string) {
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const prompt = `Analyze the image and compose a short, beautiful poem inspired by it.
  The poem should feel personal, evocative, and literary. Your response should only be the poem and keep it under 8 lines.`;

  const result = await model.generateContent([
    {
      inlineData: {
        mimeType: "image/png",
        data: imageBase64.split(",")[1],
      },
    },
    { text: prompt },
  ]);

  return result.response.text();
}
