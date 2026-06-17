const { spawnSync } = require('child_process');
const path = require('path');

const electronBin = path.join(__dirname, '..', 'node_modules', '.bin', process.platform === 'win32' ? 'electron.cmd' : 'electron');
const args = ['.'];

if (process.platform === 'linux') {
  args.push('--no-sandbox');
}

const result = spawnSync(electronBin, args, {
  cwd: path.join(__dirname, '..'),
  env: {
    ...process.env,
    NODE_ENV: 'development',
  },
  stdio: 'inherit',
});

if (result.error) {
  throw result.error;
}

if (result.signal) {
  process.kill(process.pid, result.signal);
}

process.exit(result.status ?? 0);
