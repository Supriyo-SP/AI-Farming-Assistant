const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');
const os = require('os');

function writeTempImage(base64, ext = '.jpg') {
  const buf = Buffer.from(base64, 'base64');
  const name = `img_${Date.now()}${Math.floor(Math.random() * 1000)}${ext}`;
  const tmpPath = path.join(os.tmpdir(), name);
  fs.writeFileSync(tmpPath, buf);
  return tmpPath;
}

exports.analyzeImage = async (base64Image, mimeType) => {
  // Save base64 image to temp file
  const ext = mimeType === 'image/png' ? '.png' : '.jpg';
  const tmpImagePath = writeTempImage(base64Image, ext);

  const modelDir = path.join(__dirname, '..', 'ml_models');
  const modelPath = path.join(modelDir, 'crop_disease_best.keras');

  // Validate model presence
  if (!fs.existsSync(modelPath)) {
    // allow common alternatives
    const altH5 = path.join(modelDir, 'crop_disease_best.h5');
    const altSaved = path.join(modelDir, 'crop_disease_best');
    if (fs.existsSync(altH5)) {
      return Promise.reject(new Error(`Model not found at ${modelPath}, but found ${altH5}. Rename to crop_disease_best.keras or update config.`));
    }
    if (fs.existsSync(altSaved)) {
      return Promise.reject(new Error(`Model not found at ${modelPath}, but found SavedModel dir at ${altSaved}. Rename or copy to ${modelPath} or update path in code.`));
    }
    return Promise.reject(new Error(`Model file missing. Place your Keras model at ${modelPath} (or crop_disease_best.h5 / SavedModel folder inside ${modelDir}).`));
  }

  return new Promise((resolve, reject) => {
    // Prefer using the project's .venv Python if it exists (so installed packages like tensorflow are available)
    let pythonExecutable = 'python';
    // Prefer repo-root .venv (we installed TensorFlow there), then server/ml .venv, then server .venv, then system python
    const repoVenvWin = path.join(__dirname, '..', '..', '.venv', 'Scripts', 'python.exe');
    const repoVenvNix = path.join(__dirname, '..', '..', '.venv', 'bin', 'python');
    const serverMlVenvWin = path.join(__dirname, '..', 'ml', '.venv', 'Scripts', 'python.exe');
    const serverMlVenvNix = path.join(__dirname, '..', 'ml', '.venv', 'bin', 'python');
    const serverVenvWin = path.join(__dirname, '..', '.venv', 'Scripts', 'python.exe');
    const serverVenvNix = path.join(__dirname, '..', '.venv', 'bin', 'python');

    if (fs.existsSync(repoVenvWin)) pythonExecutable = repoVenvWin;
    else if (fs.existsSync(repoVenvNix)) pythonExecutable = repoVenvNix;
    else if (fs.existsSync(serverMlVenvWin)) pythonExecutable = serverMlVenvWin;
    else if (fs.existsSync(serverMlVenvNix)) pythonExecutable = serverMlVenvNix;
    else if (fs.existsSync(serverVenvWin)) pythonExecutable = serverVenvWin;
    else if (fs.existsSync(serverVenvNix)) pythonExecutable = serverVenvNix;

    // Call Python predictor: prints a JSON object to stdout
    console.log(`Spawning predictor with: ${pythonExecutable} ${path.join(__dirname, '..', 'ml', 'predict.py')} ${modelPath} ${tmpImagePath}`);
    const py = spawn(pythonExecutable, [path.join(__dirname, '..', 'ml', 'predict.py'), modelPath, tmpImagePath], { cwd: path.join(__dirname, '..') });

    let stdout = '';
    let stderr = '';
    py.stdout.on('data', (data) => (stdout += data.toString()));
    py.stderr.on('data', (data) => (stderr += data.toString()));
    py.on('close', (code) => {
      // cleanup temp image
      try { fs.unlinkSync(tmpImagePath); } catch (e) {}

      if (code !== 0) {
        // Log stdout/stderr for diagnostics
        console.error('Predictor stdout:', stdout);
        console.error('Predictor stderr:', stderr);
        const err = new Error(`Python predictor exited with code ${code}. See server logs for stdout/stderr.`);
        return reject(err);
      }

      try {
        const parsed = JSON.parse(stdout);
        return resolve(parsed);
      } catch (e) {
        const err = new Error(`Failed to parse predictor output: ${e.message} - raw: ${stdout} ${stderr}`);
        return reject(err);
      }
    });
  });
};

// Simple heuristic treatment generator (fallback to local rules)
exports.getTreatmentRecommendation = (disease, severity) => {
  if (!disease || disease.toLowerCase().includes('healthy')) {
    return {
      organicTreatment: 'Maintain crop hygiene, use compost and mulching.',
      inorganicTreatment: 'Regular balanced NPK fertilization as per soil test.',
      chemicalTreatment: 'No chemical treatment necessary.',
      dosage: 'N/A',
      prevention: 'Rotate crops, monitor regularly for early signs.'
    };
  }

  // Generic recommendations based on severity
  const sev = (severity || '').toLowerCase();
  let chemical = 'Apply recommended fungicide/pesticide as per label.';
  let dosage = 'Follow label instructions; start with low dose.';
  if (sev.includes('low')) {
    chemical = 'Spot treat affected areas only; monitor closely.';
    dosage = 'Use minimal effective dose.';
  } else if (sev.includes('high')) {
    chemical = 'Consider broader application and consult agronomist.';
    dosage = 'Use label-recommended dose; consider protective equipment.';
  }

  return {
    organicTreatment: 'Prune affected tissue, introduce beneficial microbes, use neem oil if applicable.',
    inorganicTreatment: 'Apply corrective fertilizers based on soil test.',
    chemicalTreatment: chemical,
    dosage: dosage,
    prevention: 'Improve drainage, avoid overhead irrigation, rotate crops.'
  };
};
