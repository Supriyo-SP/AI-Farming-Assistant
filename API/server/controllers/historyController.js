const fs = require('fs');
const path = require('path');
const groqService = require('../services/groqService');

const dataDir = path.join(__dirname, '../data');
const dataPath = path.join(dataDir, 'history.json');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Helper to get history
const getHistoryData = () => {
  try {
    if (!fs.existsSync(dataPath)) {
      fs.writeFileSync(dataPath, '[]');
      return [];
    }
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading history data:', error);
    return [];
  }
};

// Helper to save history
const saveHistoryData = (data) => {
  try {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
  } catch (error) {
    console.error('Error writing history data:', error);
  }
};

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

    const newScan = {
      id: Date.now().toString(),
      userId: 'guest-user',
      disease: disease || 'Unknown',
      severity: severity || 'None',
      confidence: confidence || 'N/A',
      healthScore,
      treatments: {
        organic: organicTreatment,
        inorganic: inorganicTreatment,
        chemical: chemicalTreatment
      },
      scannedAt: new Date().toISOString()
    };

    const history = getHistoryData();
    history.push(newScan);
    saveHistoryData(history);

    res.status(201).json({ success: true, data: newScan });
  } catch (error) {
    console.error('Error saving scan history to local file:', error.message);
    res.status(200).json({ success: false, error: 'Could not save scan.' });
  }
};

// Get past 1 month of history
exports.getHistory = async (req, res, next) => {
  try {
    const history = getHistoryData();
    
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

    const recentHistory = history
      .filter(scan => new Date(scan.scannedAt) >= oneMonthAgo)
      .sort((a, b) => new Date(a.scannedAt) - new Date(b.scannedAt)); // Oldest to newest

    res.status(200).json({ success: true, data: recentHistory });
  } catch (error) {
    console.error('Error fetching history:', error.message);
    res.status(200).json({ success: true, data: [] }); 
  }
};

// Get AI Prediction (Before and After Analysis)
exports.getPrediction = async (req, res, next) => {
  try {
    const history = getHistoryData();
    
    const oneMonthAgo = new Date();
    oneMonthAgo.setDate(oneMonthAgo.getDate() - 30);

    const recentHistory = history
      .filter(scan => new Date(scan.scannedAt) >= oneMonthAgo)
      .sort((a, b) => new Date(a.scannedAt) - new Date(b.scannedAt));

    if (recentHistory.length < 2) {
      return res.status(200).json({ 
        success: true, 
        message: 'Not enough data for before-and-after analysis. Please perform more scans over time.',
        data: null 
      });
    }

    const oldestScan = recentHistory[0];
    const newestScan = recentHistory[recentHistory.length - 1];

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
      model: 'llama3-8b-8192',
      temperature: 0.2,
      max_tokens: 500,
    });

    const aiResponseText = completion.choices[0]?.message?.content || '{}';
    const parsedData = groqService.extractJSON(aiResponseText);

    if (!parsedData) {
      throw new Error(`AI returned invalid format. Raw response: ${aiResponseText}`);
    }

    res.status(200).json({ success: true, data: parsedData });
  } catch (error) {
    console.error('Error generating AI prediction:', error.message);
    res.status(200).json({ 
      success: false, 
      message: 'Failed to connect to AI.',
      data: null
    });
  }
};
