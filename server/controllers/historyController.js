const ScanHistory = require('../models/ScanHistory');
const groqService = require('../services/groqService');

// Save a new scan result
exports.saveScan = async (req, res, next) => {
  try {
    const { disease, severity, confidence, organicTreatment, inorganicTreatment, chemicalTreatment } = req.body;
    
    // Calculate a simple health score for the graph
    let healthScore = 100; // Healthy
    if (severity && severity.toLowerCase() !== 'none') {
      if (severity.toLowerCase() === 'low') healthScore = 75;
      else if (severity.toLowerCase() === 'medium') healthScore = 50;
      else if (severity.toLowerCase() === 'high') healthScore = 25;
      else healthScore = 50; // default unknown severity
    }

    const scan = new ScanHistory({
      userId: 'guest-user', // Mock user for now
      disease: disease || 'Unknown',
      severity: severity || 'None',
      confidence: confidence || 'Unknown',
      healthScore,
      treatments: {
        organic: organicTreatment,
        inorganic: inorganicTreatment,
        chemical: chemicalTreatment
      }
    });

    await scan.save();
    res.status(201).json({ success: true, data: scan });
  } catch (error) {
    console.error('Error saving scan history (DB might be down):', error.message);
    // Fail gracefully so the frontend doesn't break
    res.status(200).json({ success: false, error: 'Database disconnected, could not save scan.' });
  }
};

// Get past 1 month of history
exports.getHistory = async (req, res, next) => {
  try {
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

    const history = await ScanHistory.find({
      userId: 'guest-user',
      scannedAt: { $gte: oneMonthAgo }
    }).sort({ scannedAt: 1 }); // Oldest to newest for graphs

    res.status(200).json({ success: true, data: history });
  } catch (error) {
    console.error('Error fetching history (DB might be down):', error.message);
    res.status(200).json({ success: true, data: [] }); // Return empty array on failure
  }
};

// Get AI Prediction (Before and After Analysis)
exports.getPrediction = async (req, res, next) => {
  try {
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

    // Get the oldest and newest scans from the last 30 days
    const oldestScan = await ScanHistory.findOne({
      userId: 'guest-user',
      scannedAt: { $gte: oneMonthAgo }
    }).sort({ scannedAt: 1 });

    const newestScan = await ScanHistory.findOne({
      userId: 'guest-user',
      scannedAt: { $gte: oneMonthAgo }
    }).sort({ scannedAt: -1 });

    if (!oldestScan || !newestScan || oldestScan._id.toString() === newestScan._id.toString()) {
      return res.status(200).json({ 
        success: true, 
        message: 'Not enough data for before-and-after analysis. Please perform more scans over time.',
        data: null 
      });
    }

    // Call Groq AI for predictive analysis
    const prompt = `You are an expert AI Agronomist. 
I have tracked a crop over the past month. 
Here is the First Scan (Before): Disease: ${oldestScan.disease}, Severity: ${oldestScan.severity}.
Here is the Latest Scan (After): Disease: ${newestScan.disease}, Severity: ${newestScan.severity}.

Analyze the progression. Did the crop improve? What is the future prediction?
Respond ONLY with a valid JSON object matching this schema, no markdown blocks, no extra text:
{
  "progressStatus": "string (e.g. 'Improving', 'Declining', 'Stable')",
  "beforeAndAfterSummary": "string (A short paragraph summarizing the change)",
  "futurePrediction": "string (What to expect next week)",
  "adjustedTreatments": "string (What should the farmer change now?)"
}`;

    const completion = await groqService.groq.chat.completions.create({
      messages: [{ role: 'user', content: prompt }],
      model: 'meta-llama/llama-4-scout-17b-16e-instruct',
      temperature: 0.2,
      max_tokens: 500,
    });

    const aiResponseText = completion.choices[0]?.message?.content || '{}';
    const parsedData = groqService.extractJSON(aiResponseText);

    res.status(200).json({ success: true, data: parsedData });
  } catch (error) {
    console.error('Error generating AI prediction:', error.message);
    res.status(200).json({ 
      success: false, 
      message: 'Failed to connect to AI or Database.',
      data: null
    });
  }
};
