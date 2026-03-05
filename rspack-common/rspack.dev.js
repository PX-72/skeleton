const path = require('node:path');
const { merge } = require('webpack-merge');
const { rspack } = require('@rspack/core');
const ReactRefreshPlugin = require('@rspack/plugin-react-refresh');
const base = require('./rspack.base');
const { loadEnv, createEnvDefines } = require('./env');

/**
 * Creates a dev Rspack config.
 * @param {string} appDir - Absolute path to the app directory
 * @param {object} options - { port, extra } additional config to merge
 */
function createDevConfig(appDir, { port = 3000, extra = {} } = {}) {
  const parsed = loadEnv(appDir, 'local');

  return merge(base, {
    mode: 'development',
    devtool: 'cheap-module-source-map',
    output: {
      path: path.resolve(appDir, 'dist'),
      clean: false,
    },
    resolve: {
      alias: {
        '@shared-ui': path.resolve(appDir, '../../packages/shared-ui/src'),
        '@shared-types': path.resolve(appDir, '../../packages/shared-types/src'),
      },
    },
    devServer: {
      port,
      hot: true,
      historyApiFallback: true,
      client: {
        webSocketURL: `ws://localhost:${port}/ws`,
      },
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'X-Requested-With, content-type, Authorization',
        'Cache-Control': 'no-store',
      },
    },
    plugins: [new rspack.DefinePlugin(createEnvDefines(parsed)), new ReactRefreshPlugin()],
    ...extra,
  });
}

module.exports = { createDevConfig };
