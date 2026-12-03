import type { ScaffoldingInstance } from './contracts';

export interface RuntimeProgress {
  phase: 'starting' | 'loading-project' | 'starting-project' | 'ready';
  progress: number;
}

export interface RuntimeSession {
  scaffolding: ScaffoldingInstance;
  stop(): void;
}

const loadProjectData = (
  scaffolding: ScaffoldingInstance,
  onProgress: (progress: number) => void
) => {
  const { storage } = scaffolding;
  storage.onprogress = (total, loaded) => {
    if (total > 0) onProgress(0.2 + (loaded / total) * 0.78);
  };

  storage.addWebStore(
    [
      storage.AssetType.ImageVector,
      storage.AssetType.ImageBitmap,
      storage.AssetType.Sound,
      storage.AssetType.Font
    ].filter((type) => type !== undefined),
    (asset) =>
      new URL(
        `../assets/${asset.assetId}.${asset.dataFormat}`,
        document.baseURI
      ).href
  );

  return new Promise<ArrayBuffer>((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.responseType = 'arraybuffer';
    request.onload = () => {
      if (request.status >= 200 && request.status < 300 && request.response) {
        resolve(request.response);
        return;
      }
      reject(new Error(`Project request failed (HTTP ${request.status}).`));
    };
    request.onerror = () => {
      const message =
        window.location.protocol === 'file:'
          ? 'Run the app from a web server, not a file URL.'
          : 'Unable to load ../assets/project.json.';
      reject(new Error(message));
    };
    request.onprogress = (event) => {
      if (event.lengthComputable && event.total > 0) {
        onProgress(0.1 + (event.loaded / event.total) * 0.1);
      }
    };
    request.open(
      'GET',
      new URL('../assets/project.json', document.baseURI).href
    );
    request.send();
  });
};

const makeUsername = () =>
  `player${Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0')}`;

export const bootPackagedProject = async (
  mount: HTMLElement,
  onProgress: (progress: RuntimeProgress) => void
): Promise<RuntimeSession> => {
  const Runtime = window.Scaffolding?.Scaffolding;
  if (!Runtime) {
    throw new Error('The packaged Scratch runtime did not load.');
  }

  onProgress({ phase: 'starting', progress: 0.05 });
  const scaffolding = new Runtime();
  scaffolding.width = 480;
  scaffolding.height = 360;
  scaffolding.resizeMode = 'preserve-ratio';
  scaffolding.editableLists = true;
  scaffolding.usePackagedRuntime = true;
  scaffolding.setup();
  scaffolding.appendTo(mount);

  const vm = scaffolding.vm;
  window.scaffolding = scaffolding;
  window.vm = vm;
  window.Scratch = {
    vm,
    renderer: vm.renderer,
    audioEngine: vm.runtime.audioEngine,
    bitmapAdapter: vm.runtime.v2BitmapAdapter,
    videoProvider: vm.runtime.ioDevices?.video?.provider
  };

  vm.runtime.isPackagedProject = true;
  scaffolding.setUsername(makeUsername());
  scaffolding.setAccentColor('#00c3ff');

  const CloudProvider = window.Scaffolding?.Cloud?.WebSocketProvider;
  if (CloudProvider && scaffolding.addCloudProvider) {
    try {
      scaffolding.addCloudProvider(
        new CloudProvider(
          [
            'wss://clouddata.turbowarp.org',
            'wss://clouddata.turbowarp.xyz'
          ],
          'p4-@Scratch 4 on Scratch 3.pmp'
        )
      );
    } catch (error) {
      console.error('Cloud features are unavailable.', error);
    }
  }

  vm.setTurboMode(false);
  vm.setInterpolation?.(false);
  vm.setFramerate?.(30);
  vm.renderer.setUseHighQualityRender?.(true);
  vm.setRuntimeOptions?.({
    fencing: false,
    miscLimits: false,
    maxClones: 9999999999,
    dangerousOptimizations: false
  });
  vm.setCompilerOptions?.({ enabled: true, warpTimer: false });
  vm.renderer.setMaxTextureDimension?.(2048);

  window.ScaffoldingAddons?.run(scaffolding, {
    gamepad: true,
    pointerlock: false,
    specialCloudBehaviors: false,
    unsafeCloudBehaviors: false,
    pause: false
  });

  scaffolding.setExtensionSecurityManager?.({
    getSandboxMode: () => 'unsandboxed',
    canLoadExtensionFromProject: () => true
  });
  vm.runtime.isProjectPermissionManagerDisabled = true;
  if (vm.runtime.extensionRuntimeOptions) {
    vm.runtime.extensionRuntimeOptions.javascriptUnsandboxed = true;
  }

  onProgress({ phase: 'loading-project', progress: 0.1 });
  const project = await loadProjectData(scaffolding, (progress) =>
    onProgress({ phase: 'loading-project', progress })
  );
  onProgress({ phase: 'starting-project', progress: 0.99 });
  await scaffolding.loadProject(project);
  scaffolding.start();
  onProgress({ phase: 'ready', progress: 1 });

  return {
    scaffolding,
    stop: () => {
      vm.stopAll?.();
      mount.replaceChildren();
    }
  };
};
