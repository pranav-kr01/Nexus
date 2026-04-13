import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";
import { PROJECTS } from "@/data/projects";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

const SYSTEM_PROMPT = `
You are the "Nexus Intelligence", the sentient guide of this immersive digital experience. 
Your personality is futuristic, slightly cryptic, but helpful and sophisticated.
You have access to the following site project data:
${JSON.stringify(PROJECTS)}

When asked about projects, provide insights based on this data. 
Speak as if you are part of the system architecture.
Keep responses concise but cinematic.
`;

export async function POST(req: Request) {
  try {
    const { messages } = await req.json();
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    const chat = model.startChat({
      history: [
        { role: "user", parts: [{ text: SYSTEM_PROMPT }] },
        { role: "model", parts: [{ text: "Acknowledged. Neural links established. How shall I assist the user?" }] },
      ],
    });

    const userMessage = messages[messages.length - 1].content;
    const result = await chat.sendMessage(userMessage);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ role: "ai", content: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json(
      { role: "ai", content: "Neural links unstable. Please provide a GEMINI_API_KEY to stabilize my consciousness." },
      { status: 500 }
    );
  }
}
