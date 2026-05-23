const Groq = require('groq-sdk');
const dotenv = require('dotenv');
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Helper to extract JSON from a response that might contain markdown fences or extra text
function extractJSON(text) {
  // Try direct parse first
  try { return JSON.parse(text.trim()); } catch (e) {}
  // Try stripping markdown code fences
  const stripped = text.replace(/```json\s*/gi, '').replace(/```\s*/g, '').trim();
  try { return JSON.parse(stripped); } catch (e) {}
  // Try finding a JSON object in the text
  const match = text.match(/\{[\s\S]*\}/);
  if (match) {
    try { return JSON.parse(match[0]); } catch (e) {}
  }
  return null;
}

// Since llama-4-scout might not be universally available in the SDK yet depending on the exact version, 
// using llama-3.2-90b-vision-preview or fallback to standard vision models as necessary in real scenarios.
// Assuming "llama-3.2-90b-vision-preview" for vision if scout isn't found by the Groq router, 
// but we will use the string requested by the user.

exports.analyzeImage = async (base64Image, mimeType) => {
  try {
    const prompt = `Analyze this crop/leaf image. Determine if the crop is healthy or if it has a disease.
If it is completely healthy, set "disease" to "Healthy (No Disease)" and "severity" to "None". 
Otherwise, identify the specific disease present.
Respond ONLY with a valid JSON object matching this schema, no markdown blocks, no extra text:
{
  "disease": "string",
  "confidence": "string (e.g. '94%')",
  "severity": "string (e.g. 'Low', 'Medium', 'High', or 'None')",
  "description": "string"
}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: `data:${mimeType};base64,${base64Image}` } }
          ]
        }
      ],
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      temperature: 0.1,
      max_tokens: 500,
    });

    const responseText = chatCompletion.choices[0]?.message?.content;
    console.log("Groq vision raw response:", responseText);
    
    const parsed = extractJSON(responseText);
    if (!parsed) {
      console.error("Failed to parse Groq vision response:", responseText);
      throw new Error("Failed to parse AI vision response.");
    }
    return parsed;
  } catch (error) {
    console.error("Error in analyzeImage service:", error);
    throw error;
  }
};

exports.getTreatmentRecommendation = async (disease, severity) => {
  try {
    const prompt = `You are an expert agronomist. 
I have a crop that has been diagnosed with "${disease}" with a severity of "${severity}".
Provide a treatment and prevention recommendation. If the crop is healthy, provide general maintenance and prevention tips.
Respond ONLY with a valid JSON object matching this schema, no markdown blocks, no extra text:
{
  "organicTreatment": "string",
  "inorganicTreatment": "string",
  "chemicalTreatment": "string",
  "dosage": "string",
  "prevention": "string"
}`;

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: prompt
        }
      ],
      model: "meta-llama/llama-4-scout-17b-16e-instruct",
      temperature: 0.3,
      max_tokens: 500,
    });

    const responseText = chatCompletion.choices[0]?.message?.content;
    console.log("Groq treatment raw response:", responseText);
    
    const parsed = extractJSON(responseText);
    if (!parsed) {
      console.error("Failed to parse Groq treatment response:", responseText);
      throw new Error("Failed to parse AI treatment response.");
    }
    return parsed;
  } catch (error) {
    console.error("Error in getTreatmentRecommendation service:", error);
    throw error;
  }
};
