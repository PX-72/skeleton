const path = require('path');
const { rspack } = require('@rspack/core');
const { createDevConfig } = require('../../rspack-common/rspack.dev');
const { createProdConfig } = require('../../rspack-common/rspack.prod');

const appDir = __dirname;

module.exports = function (env) {
  const environment = env.environment || 'local';
  const isProd = environment !== 'local';

  const baseConfig = isProd
    ? createProdConfig(appDir, environment, {
        extra: {
          optimization: {
            runtimeChunk: 'single',
          },
        },
      })
    : createDevConfig(appDir, { port: 3001 });

  return {
    ...baseConfig,
    plugins: [
      ...(baseConfig.plugins || []),
      new rspack.HtmlRspackPlugin({
        template: path.resolve(appDir, 'public/index.html'),
      }),
    ],
  };
};
