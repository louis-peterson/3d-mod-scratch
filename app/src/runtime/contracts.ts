export interface RuntimeAsset {
  assetId: string;
  dataFormat: string;
}

export interface RuntimeStorage {
  AssetType: {
    ImageVector?: unknown;
    ImageBitmap?: unknown;
    Sound?: unknown;
    Font?: unknown;
  };
  onprogress?: (total: number, loaded: number) => void;
  addWebStore(
    types: unknown[],
    getAssetUrl: (asset: RuntimeAsset) => string
  ): void;
}

export interface RuntimeVm {
  renderer: {
    setUseHighQualityRender?(enabled: boolean): void;
    setMaxTextureDimension?(size: number): void;
  };
  runtime: {
    audioEngine?: unknown;
    v2BitmapAdapter?: unknown;
    ioDevices?: { video?: { provider?: unknown } };
    extensionRuntimeOptions?: { javascriptUnsandboxed?: boolean };
    isPackagedProject?: boolean;
    isProjectPermissionManagerDisabled?: boolean;
  };
  setTurboMode(enabled: boolean): void;
  setInterpolation?(enabled: boolean): void;
  setFramerate?(fps: number): void;
  setRuntimeOptions?(options: {
    fencing: boolean;
    miscLimits: boolean;
    maxClones: number;
    dangerousOptimizations: boolean;
  }): void;
  setCompilerOptions?(options: { enabled: boolean; warpTimer: boolean }): void;
  stopAll?(): void;
}

export interface ScaffoldingInstance {
  width: number;
  height: number;
  resizeMode: string;
  editableLists: boolean;
  usePackagedRuntime: boolean;
  storage: RuntimeStorage;
  vm: RuntimeVm;
  setup(): void;
  appendTo(element: HTMLElement): void;
  setUsername(username: string): void;
  setAccentColor(color: string): void;
  addCloudProvider?(provider: unknown): void;
  setExtensionSecurityManager?(manager: {
    getSandboxMode(): string;
    canLoadExtensionFromProject(): boolean;
  }): void;
  loadProject(project: ArrayBuffer): Promise<void>;
  start(): void;
}

export interface RuntimeConstructor {
  new (): ScaffoldingInstance;
}

export interface ScratchRuntimeGlobals {
  Scaffolding?: {
    Scaffolding: RuntimeConstructor;
    Cloud?: {
      WebSocketProvider: new (urls: string[], projectId: string) => unknown;
    };
  };
  ScaffoldingAddons?: {
    run(
      scaffolding: ScaffoldingInstance,
      options: {
        gamepad: boolean;
        pointerlock: boolean;
        specialCloudBehaviors: boolean;
        unsafeCloudBehaviors: boolean;
        pause: boolean;
      }
    ): void;
  };
}

declare global {
  interface Window extends ScratchRuntimeGlobals {
    scaffolding?: ScaffoldingInstance;
    vm?: RuntimeVm;
    Scratch?: {
      vm: RuntimeVm;
      renderer: RuntimeVm['renderer'];
      audioEngine: unknown;
      bitmapAdapter: unknown;
      videoProvider: unknown;
    };
  }
}
