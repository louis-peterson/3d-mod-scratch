export type AppPhase =
  | 'starting'
  | 'loading-project'
  | 'starting-project'
  | 'ready'
  | 'error';

export interface AppState {
  phase: AppPhase;
  progress: number;
  error: string | null;
}

type Listener = (state: Readonly<AppState>) => void;

export class AppController {
  private state: AppState = {
    phase: 'starting',
    progress: 0,
    error: null
  };

  private readonly listeners = new Set<Listener>();

  getState = (): Readonly<AppState> => this.state;

  subscribe = (listener: Listener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  setProgress = (phase: AppPhase, progress: number): void => {
    this.update({
      phase,
      progress: Math.max(0, Math.min(1, progress)),
      error: null
    });
  };

  setError = (error: unknown): void => {
    this.update({
      phase: 'error',
      progress: this.state.progress,
      error: error instanceof Error ? error.message : String(error)
    });
  };

  private update(state: AppState): void {
    this.state = state;
    for (const listener of this.listeners) listener(this.state);
  }
}
