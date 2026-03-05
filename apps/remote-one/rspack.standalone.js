const path = require('path');
const { rspack } = require('@rspack/core');
const { createDevConfig } = require('../../rspack-common/rspack.dev');

const appDir = __dirname;

module.exports = function (env) {
  const baseConfig = createDevConfig(appDir, { port: 3002 });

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
