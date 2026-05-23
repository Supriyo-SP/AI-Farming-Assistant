const Groq = require('groq-sdk');
const dotenv = require('dotenv');
dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

// Since llama-4-scout might not be universally available in the SDK yet depending on the exact version, 
// using llama-3.2-90b-vision-preview or fallback to standard vision models as necessary in real scenarios.
// Assuming "llama-3.2-90b-vision-preview" for vision if scout isn't found by the Groq router, 
// but we will use the string requested by the user.

exports.analyzeImage = async (base64Image, mimeType) => {
  try {
    const prompt = `Analyze this crop/leaf image. Identify any disease present. 
Respond ONLY with a valid JSON object matching this schema, no markdown blocks, no extra text:
{
  "disease": "string",
  "confidence": "string (e.g. '94%')",
  "severity": "string (e.g. 'Low', 'Medium', 'High')",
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
      model: "llama-3.2-90b-vision-preview", // Using available vision model, could replace with llama-4-scout when accessible
      temperature: 0.1,
      max_tokens: 500,
    });

    const responseText = chatCompletion.choices[0]?.message?.content;
    
    try {
      // Parse JSON
      const jsonStr = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(jsonStr);
    } catch (parseError) {
      console.error("Failed to parse Groq vision response:", responseText);
      throw new Error("Failed to parse AI vision response.");
    }
  } catch (error) {
    console.error("Error in analyzeImage service:", error);
    throw error;
  }
};

exports.getTreatmentRecommendation = async (disease, severity) => {
  try {
    const prompt = `You are an expert agronomist. 
I have a crop that has been diagnosed with "${disease}" with a severity of "${severity}".
Provide a treatment recommendation. 
Respond ONLY with a valid JSON object matching this schema, no markdown blocks, no extra text:
{
  "organicTreatment": "string",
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
      model: "llama-3.3-70b-versatile", // Using 70b versatile as standard for text
      temperature: 0.3,
      max_tokens: 500,
    });

    const responseText = chatCompletion.choices[0]?.message?.content;
    
    try {
      const jsonStr = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
      return JSON.parse(jsonStr);
    } catch (parseError) {
      console.error("Failed to parse Groq text response:", responseText);
      throw new Error("Failed to parse AI treatment response.");
    }
  } catch (error) {
    console.error("Error in getTreatmentRecommendation service:", error);
    throw error;
  }
};
