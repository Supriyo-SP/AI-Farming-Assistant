const groqService = require('../services/groqService');
const localModelService = require('../services/localModelService');

exports.diagnoseCrop = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'Please upload an image file.' });
    }

    // Convert image buffer to base64
    const base64Image = req.file.buffer.toString('base64');
    const mimeType = req.file.mimetype;

    // 1. Vision Analysis using local Keras model
    let visionAnalysis;
    try {
      visionAnalysis = await localModelService.analyzeImage(base64Image, mimeType);
    } catch (err) {
      console.error('Local model analysis failed:', err);
      // Fallback to Groq (commented out per request)
      // const visionAnalysis = await groqService.analyzeImage(base64Image, mimeType);
      return res.status(500).json({ error: 'Failed to analyze the image with local model.', details: err.message });
    }
    
    // Check if we got a valid response
    if (!visionAnalysis || !visionAnalysis.disease) {
       // Just as a fallback if the vision model is unable to process or parse properly
       return res.status(500).json({ error: 'Failed to analyze the image. Please try again.' });
    }

    // 2. Treatment Recommendation using local heuristic
    const treatmentPlan = localModelService.getTreatmentRecommendation(visionAnalysis.disease, visionAnalysis.severity);
    // If you want to use Groq for treatment recommendations, uncomment the following:
    // const treatmentPlan = await groqService.getTreatmentRecommendation(visionAnalysis.disease, visionAnalysis.severity);

    // Combine results
    const result = {
      disease: visionAnalysis.disease,
      confidence: visionAnalysis.confidence,
      severity: visionAnalysis.severity,
      description: visionAnalysis.description,
      organicTreatment: treatmentPlan.organicTreatment,
      inorganicTreatment: treatmentPlan.inorganicTreatment,
      chemicalTreatment: treatmentPlan.chemicalTreatment,
      dosage: treatmentPlan.dosage,
      prevention: treatmentPlan.prevention
    };

    res.status(200).json(result);
  } catch (error) {
    console.error('Error in diagnoseCrop:', error);
    next(error);
  }
};
