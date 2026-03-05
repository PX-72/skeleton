import { createInstance } from '@module-federation/enhanced/runtime';
import React, { type ComponentType, lazy } from 'react';

// Use createInstance (not the deprecated init) and call loadRemote on the returned instance.
// The standalone loadRemote export relies on a module-scoped variable that only init() sets,
// so it throws RUNTIME-009. Using mfInstance.loadRemote() bypasses that.
// REACT_VERSION: when upgrading React, also update mf-runtime.ts, remote-*/rspack.federated.js, and */package.json
const mfInstance = createInstance({
  name: 'appShell',
  remotes: [
    {
      name: 'remoteOne',
      entry: `${process.env.REMOTE_ONE_URL}/mf-manifest.json`,
    },
    {
      name: 'remoteTwo',
      entry: `${process.env.REMOTE_TWO_URL}/mf-manifest.json`,
    },
  ],
  shared: {
    react: {
      version: '19.2.4',
      scope: 'default',
      lib: () => React,
      shareConfig: { singleton: true, requiredVersion: '^19.0.0' },
    },
    'react-dom': {
      version: '19.2.4',
      scope: 'default',
      shareConfig: { singleton: true, requiredVersion: '^19.0.0' },
    },
    'shared-ui': {
      version: '0.0.0',
      scope: 'default',
      shareConfig: { singleton: true, requiredVersion: '*' },
    },
  },
});

export function lazyLoadRemote<T extends ComponentType>(remoteName: string, exposedModule: string) {
  return lazy(async () => {
    const module = await mfInstance.loadRemote<{ default: T }>(`${remoteName}/${exposedModule}`);
    if (!module) {
      throw new Error(`Failed to load remote module: ${remoteName}/${exposedModule}`);
    }
    return module;
  });
}
