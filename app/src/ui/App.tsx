import { useEffect, useRef, useState } from 'preact/hooks';
import { bootPackagedProject, type RuntimeSession } from '../runtime/boot';
import { OverlayHost } from './overlays/OverlayHost';
import { AppController, type AppState } from './controller';
import { StatusPanel } from './components/StatusPanel';

const controller = new AppController();

export const App = () => {
  const mount = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<Readonly<AppState>>(controller.getState());
  const [attempt, setAttempt] = useState(0);

  useEffect(() => controller.subscribe(setState), []);

  useEffect(() => {
    const element = mount.current;
    if (!element) return;

    let active = true;
    let session: RuntimeSession | undefined;

    void bootPackagedProject(element, ({ phase, progress }) => {
      if (active) controller.setProgress(phase, progress);
    })
      .then((startedSession) => {
        session = startedSession;
      })
      .catch((error: unknown) => {
        if (active) controller.setError(error);
      });

    return () => {
      active = false;
      session?.stop();
    };
  }, [attempt]);

  return (
    <main class="app-shell">
      <div class="runtime-mount" ref={mount} />
      <StatusPanel
        state={state}
        onRetry={() => {
          controller.setProgress('starting', 0);
          setAttempt((value) => value + 1);
        }}
      />
      <OverlayHost />
    </main>
  );
};
