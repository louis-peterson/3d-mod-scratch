// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { bootPackagedProject } from './boot';
import type {
  RuntimeAsset,
  RuntimeStorage,
  RuntimeVm,
  ScaffoldingInstance
} from './contracts';

class MockRequest {
  responseType = '';
  status = 200;
  response: ArrayBuffer | null = new ArrayBuffer(4);
  onload: (() => void) | null = null;
  onerror: (() => void) | null = null;
  onprogress: ((event: ProgressEvent) => void) | null = null;
  url = '';

  open(_method: string, url: string): void {
    this.url = url;
  }

  send(): void {
    queueMicrotask(() => this.onload?.());
  }
}

describe('bootPackagedProject', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    delete window.Scaffolding;
    delete window.ScaffoldingAddons;
    delete window.scaffolding;
    delete window.vm;
    delete window.Scratch;
  });

  it('loads the project through the compatibility runtime with pointer lock off', async () => {
    document.head.innerHTML = '<base href="http://localhost/app/">';
    const addonOptions: unknown[] = [];
    const runtimeStorage: RuntimeStorage = {
      AssetType: { ImageVector: 1, ImageBitmap: 2, Sound: 3, Font: 4 },
      addWebStore: vi.fn(
        (
          _types: unknown[],
          _getAssetUrl: (asset: RuntimeAsset) => string
        ) => {}
      )
    };
    const runtimeVm: RuntimeVm = {
      renderer: {},
      runtime: { extensionRuntimeOptions: {} },
      setTurboMode: vi.fn((_enabled: boolean) => {}),
      stopAll: vi.fn()
    };
    class MockScaffolding implements ScaffoldingInstance {
      static instance: MockScaffolding | undefined;

      width = 0;
      height = 0;
      resizeMode = '';
      editableLists = false;
      usePackagedRuntime = false;
      storage = runtimeStorage;
      vm = runtimeVm;
      setup = vi.fn(() => {});
      appendTo = vi.fn((_element: HTMLElement) => {});
      setUsername = vi.fn((_username: string) => {});
      setAccentColor = vi.fn((_color: string) => {});
      loadProject = vi.fn(async (_project: ArrayBuffer) => {});
      start = vi.fn(() => {});

      constructor() {
        MockScaffolding.instance = this;
      }
    }

    window.Scaffolding = {
      Scaffolding: MockScaffolding
    };
    window.ScaffoldingAddons = {
      run: (_instance, options) => addonOptions.push(options)
    };
    vi.stubGlobal('XMLHttpRequest', MockRequest);

    const mount = document.createElement('div');
    const progress: number[] = [];
    const session = await bootPackagedProject(mount, (update) =>
      progress.push(update.progress)
    );
    const scaffolding = MockScaffolding.instance;
    if (!scaffolding) throw new Error('Runtime constructor was not called.');

    expect(scaffolding.loadProject).toHaveBeenCalledWith(
      expect.any(ArrayBuffer)
    );
    expect(scaffolding.start).toHaveBeenCalledOnce();
    expect(addonOptions).toEqual([
      expect.objectContaining({ pointerlock: false })
    ]);
    expect(progress.at(-1)).toBe(1);

    session.stop();
    expect(runtimeVm.stopAll).toHaveBeenCalledOnce();
  });
});
