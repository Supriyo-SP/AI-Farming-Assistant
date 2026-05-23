const { execSync } = require('child_process');

console.log('Clearing ports 3000 and 5000...');
try {
  execSync('npx --yes kill-port 3000 5000', { stdio: 'inherit' });
  console.log('Ports cleared successfully.');
} catch (error) {
  console.log('No processes were running on these ports or could not be killed.');
}
