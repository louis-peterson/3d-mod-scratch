(() => {
  "use strict";

  const appElement = document.getElementById("app");
  const loadingScreen = document.getElementById("loading");
  const loadingBar = document.getElementById("loading-inner");
  const errorScreen = document.getElementById("error");
  const errorMessage = document.getElementById("error-message");
  const errorStack = document.getElementById("error-stack");

  const setProgress = (progress) => {
    loadingBar.style.width = `${progress * 100}%`;
  };

  const setError = (error) => {
    console.error(error);
    errorScreen.hidden = false;
    errorMessage.textContent = String(error);
    errorStack.textContent = `${error?.stack || "No stack trace available"}\nUser agent: ${navigator.userAgent}`;
  };

  const makeFullscreenIcon = (isFullscreen) => {
    const paths = isFullscreen
      ? "M3 8V3h5M3 3l6 6M16 3h5v5M21 3l-6 6M3 16v5h5M3 21l6-6M16 21h5v-5M21 21l-6-6"
      : "M8 3H3v5M3 3l6 6M16 3h5v5M21 3l-6 6M3 16v5h5M3 21l6-6M16 21h5v-5M21 21l-6-6";
    const icon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24"><path d="${paths}" fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(icon)}`;
  };

  const setupFullscreenButton = () => {
    if (!document.fullscreenEnabled && !document.webkitFullscreenEnabled) return;

    let isFullscreen = false;
    const button = document.createElement("button");
    const icon = document.createElement("img");
    button.type = "button";
    button.className = "fullscreen-button";
    icon.alt = "";
    icon.draggable = false;
    button.appendChild(icon);

    const updateFullscreen = () => {
      isFullscreen = Boolean(
        document.fullscreenElement || document.webkitFullscreenElement
      );
      document.body.classList.toggle("is-fullscreen", isFullscreen);
      button.setAttribute(
        "aria-label",
        isFullscreen ? "Exit fullscreen" : "Enter fullscreen"
      );
      icon.src = makeFullscreenIcon(isFullscreen);
    };

    button.addEventListener("click", () => {
      if (isFullscreen) {
        if (document.exitFullscreen) {
          document.exitFullscreen();
        } else {
          document.webkitExitFullscreen?.();
        }
      } else if (document.body.requestFullscreen) {
        document.body.requestFullscreen();
      } else {
        document.body.webkitRequestFullscreen?.();
      }
    });

    updateFullscreen();
    document.addEventListener("fullscreenchange", updateFullscreen);
    document.addEventListener("webkitfullscreenchange", updateFullscreen);
    document.body.appendChild(button);
  };

  const loadProjectData = (storage) => {
    storage.onprogress = (total, loaded) => {
      if (total > 0) setProgress(0.2 + (loaded / total) * 0.78);
    };

    storage.addWebStore(
      [
        storage.AssetType.ImageVector,
        storage.AssetType.ImageBitmap,
        storage.AssetType.Sound,
        storage.AssetType.Font
      ].filter(Boolean),
      (asset) =>
        new URL(
          `./assets/${asset.assetId}.${asset.dataFormat}`,
          document.baseURI
        ).href
    );

    return new Promise((resolve, reject) => {
      const request = new XMLHttpRequest();
      request.responseType = "arraybuffer";
      request.onload = () => {
        if (request.status >= 200 && request.status < 300) {
          resolve(request.response);
        } else {
          reject(new Error(`Project request failed (HTTP ${request.status}).`));
        }
      };
      request.onerror = () => {
        const message =
          window.location.protocol === "file:"
            ? "Run this project from a web server, not a file URL."
            : "Unable to load assets/project.json.";
        reject(new Error(message));
      };
      request.onprogress = (event) => {
        if (event.lengthComputable && event.total > 0) {
          setProgress(0.1 + (event.loaded / event.total) * 0.1);
        }
      };
      request.open("GET", "./assets/project.json");
      request.send();
    });
  };

  const createScaffolding = () => {
    const scaffolding = new Scaffolding.Scaffolding();
    scaffolding.width = 480;
    scaffolding.height = 360;
    scaffolding.resizeMode = "preserve-ratio";
    scaffolding.editableLists = true;
    scaffolding.usePackagedRuntime = true;
    scaffolding.setup();
    scaffolding.appendTo(appElement);

    const vm = scaffolding.vm;
    window.scaffolding = scaffolding;
    window.vm = vm;
    window.Scratch = {
      vm,
      renderer: vm.renderer,
      audioEngine: vm.runtime.audioEngine,
      bitmapAdapter: vm.runtime.v2BitmapAdapter,
      videoProvider: vm.runtime.ioDevices.video.provider
    };

    vm.runtime.isPackagedProject = true;
    scaffolding.setUsername(
      `player${Math.floor(Math.random() * 10000)
        .toString()
        .padStart(4, "0")}`
    );
    scaffolding.setAccentColor("#00c3ff");

    try {
      scaffolding.addCloudProvider(
        new Scaffolding.Cloud.WebSocketProvider(
          [
            "wss://clouddata.turbowarp.org",
            "wss://clouddata.turbowarp.xyz"
          ],
          "p4-@Scratch 4 on Scratch 3.pmp"
        )
      );
    } catch (error) {
      console.error("Cloud features are unavailable.", error);
    }

    setupFullscreenButton();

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

    if (typeof ScaffoldingAddons !== "undefined") {
      ScaffoldingAddons.run(scaffolding, {
        gamepad: true,
        pointerlock: false,
        specialCloudBehaviors: false,
        unsafeCloudBehaviors: false,
        pause: false
      });
    }

    scaffolding.setExtensionSecurityManager({
      getSandboxMode: () => "unsandboxed",
      canLoadExtensionFromProject: () => true
    });
    vm.runtime.isProjectPermissionManagerDisabled = true;
    vm.runtime.extensionRuntimeOptions.javascriptUnsandboxed = true;

    return scaffolding;
  };

  const run = async () => {
    setProgress(0.1);
    const scaffolding = createScaffolding();
    const projectData = await loadProjectData(scaffolding.storage);
    await scaffolding.loadProject(projectData);
    setProgress(1);
    loadingScreen.hidden = true;
    scaffolding.start();
  };

  run().catch(setError);
})();
