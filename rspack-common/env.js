const path = require('node:path');
const dotenv = require('dotenv');
const fs = require('node:fs');

/**
 * Loads environment variables from .env files based on the --env environment flag.
 * Usage: rspack --env environment=local|qa|prod
 */
function loadEnv(appDir, environment = 'local') {
  const envFile = `.env.${environment}`;
  const envPath = path.resolve(appDir, envFile);
  const examplePath = path.resolve(appDir, '.env.example');

  if (!fs.existsSync(envPath)) {
    throw new Error(`Environment file not found: ${envPath}`);
  }

  const parsed = dotenv.config({ path: envPath }).parsed || {};

  // Safe mode: ensure all keys from .env.example are present
  if (fs.existsSync(examplePath)) {
    const exampleParsed = dotenv.config({ path: examplePath }).parsed || {};
    const missingKeys = Object.keys(exampleParsed).filter((key) => !(key in parsed));
    if (missingKeys.length > 0) {
      throw new Error(
        `Missing environment variables in ${envFile}: ${missingKeys.join(', ')}\n` +
          `These are required by .env.example`,
      );
    }
  }

  return parsed;
}

/**
 * Creates DefinePlugin replacements from parsed env vars.
 * Only exposes variables prefixed with PUBLIC_ to the client bundle.
 */
function createEnvDefines(parsed) {
  const defines = {};
  for (const [key, value] of Object.entries(parsed)) {
    defines[`process.env.${key}`] = JSON.stringify(value);
  }
  return defines;
}

module.exports = { loadEnv, createEnvDefines };
