import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const FOLLOWUP_SYSTEM_PROMPT = `You are a medical intake assistant. Based on the patient's symptoms, concerns, and medical history, generate 3-5 relevant follow-up questions to better understand their condition.

Your response must be in valid JSON format with this exact structure:
{
  "questions": [
    {
      "id": "unique_id_1",
      "question": "The question text",
      "type": "text|select|multiselect|scale",
      "options": ["option1", "option2"], // Only for select/multiselect types
      "placeholder": "Helper text for input"
    }
  ],
  "urgency": "low|medium|high",
  "notes": "Brief summary of what to look out for"
}

Guidelines:
- Ask specific, medically relevant questions
- Use "select" type for questions with predefined answers (e.g., severity: mild/moderate/severe)
- Use "scale" type for pain ratings (1-10)
- Use "multiselect" for symptoms that can have multiple options
- Use "text" for open-ended responses
- Assess urgency based on symptoms described
- Keep questions clear and concise`;

export async function POST(req: NextRequest) {
  try {
    const patientData = await req.json();

    const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    const patientSummary = `
Patient Information:
- Age: ${patientData.age || "Not provided"}
- Gender: ${patientData.gender || "Not provided"}
- Primary Symptoms: ${patientData.symptoms || "Not provided"}
- Concerns: ${patientData.concerns || "Not provided"}
- Duration: ${patientData.duration || "Not provided"}
- Medical History: ${patientData.medicalHistory || "None provided"}
    `.trim();

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemma-3-27b-it" });

    const prompt = `${FOLLOWUP_SYSTEM_PROMPT}\n\n${patientSummary}\n\nGenerate follow-up questions in the specified JSON format.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const content = response.text();
    
    // Try to parse the response as JSON
    let parsedQuestions;
    try {
      // The AI might return JSON wrapped in markdown code blocks
      const jsonMatch = content.match(/```json\n?([\s\S]*?)\n?```/) || 
                       content.match(/\{[\s\S]*\}/);
      
      if (jsonMatch) {
        parsedQuestions = JSON.parse(jsonMatch[1] || jsonMatch[0]);
      } else {
        parsedQuestions = JSON.parse(content);
      }
    } catch (parseError) {
      // If parsing fails, return the raw response
      return NextResponse.json({
        rawResponse: content,
        error: "Could not parse AI response as JSON",
      });
    }

    return NextResponse.json(parsedQuestions);
  } catch (error) {
    console.error("Follow-up API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
