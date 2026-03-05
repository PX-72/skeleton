const path = require('path');
const { rspack } = require('@rspack/core');
const { ModuleFederationPlugin } = require('@module-federation/enhanced/rspack');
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
            runtimeChunk: false,
          },
        },
      })
    : createDevConfig(appDir, { port: 3003 });

  return {
    ...baseConfig,
    plugins: [
      ...(baseConfig.plugins || []),
      new ModuleFederationPlugin({
        name: 'remoteTwo',
        filename: 'remoteEntry.js',
        manifest: true,
        exposes: {
          './RemoteTwo': './src/AppContainer',
        },
        // REACT_VERSION: when upgrading React, also update mf-runtime.ts, remote-*/rspack.federated.js, and */package.json
        shared: {
          react: { singleton: true, requiredVersion: '^19.0.0' },
          'react-dom': { singleton: true, requiredVersion: '^19.0.0' },
          'shared-ui': { singleton: true },
        },
      }),
    ],
  };
};
