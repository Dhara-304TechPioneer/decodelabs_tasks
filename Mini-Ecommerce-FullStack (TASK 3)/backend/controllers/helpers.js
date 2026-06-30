const fs = require('fs').promises;

async function readJSON(path) {
  try {
    const data = await fs.readFile(path, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

async function writeJSON(path, data) {
  await fs.writeFile(path, JSON.stringify(data, null, 2), 'utf8');
}

module.exports = { readJSON, writeJSON };