const path = require('node:path');
const { merge } = require('webpack-merge');
const { rspack, CssExtractRspackPlugin } = require('@rspack/core');
const base = require('./rspack.base');
const { loadEnv, createEnvDefines } = require('./env');

/**
 * Creates a production Rspack config.
 * @param {string} appDir - Absolute path to the app directory
 * @param {string} environment - 'local' | 'qa' | 'prod'
 * @param {object} options - { extra } additional config to merge
 */
function createProdConfig(appDir, environment = 'prod', { extra = {} } = {}) {
  const parsed = loadEnv(appDir, environment);

  return merge(base, {
    mode: 'production',
    devtool: 'source-map',
    output: {
      path: path.resolve(appDir, 'dist'),
      filename: 'static/js/[name].[contenthash:8].js',
      chunkFilename: 'static/js/[name].[contenthash:8].chunk.js',
      clean: true,
    },
    resolve: {
      alias: {
        '@shared-ui': path.resolve(appDir, '../../packages/shared-ui/dist'),
        '@shared-types': path.resolve(appDir, '../../packages/shared-types/dist'),
      },
    },
    optimization: {
      moduleIds: 'deterministic',
      runtimeChunk: 'single',
      splitChunks: {
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
          },
        },
      },
    },
    plugins: [
      new rspack.DefinePlugin(createEnvDefines(parsed)),
      new CssExtractRspackPlugin({
        filename: 'static/css/[name].[contenthash:8].css',
        chunkFilename: 'static/css/[name].[contenthash:8].chunk.css',
      }),
    ],
    ...extra,
  });
}

module.exports = { createProdConfig };
