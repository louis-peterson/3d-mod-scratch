import type { AppState } from '../controller';

const phaseLabels: Record<AppState['phase'], string> = {
  starting: 'Preparing editor',
  'loading-project': 'Loading project',
  'starting-project': 'Starting project',
  ready: 'Project ready',
  error: 'Could not start'
};

interface StatusPanelProps {
  state: Readonly<AppState>;
  onRetry: () => void;
}

export const StatusPanel = ({ state, onRetry }: StatusPanelProps) => (
  <aside class={`status-panel${state.phase === 'error' ? ' is-error' : ''}`}>
    <div class="status-heading">
      <span class="status-indicator" aria-hidden="true" />
      <strong>{phaseLabels[state.phase]}</strong>
    </div>
    {state.phase === 'error' ? (
      <>
        <p role="alert">{state.error}</p>
        <button type="button" onClick={onRetry}>
          Retry
        </button>
      </>
    ) : (
      <progress
        aria-label={phaseLabels[state.phase]}
        max="1"
        value={state.progress}
      />
    )}
    <a href="../index.html">Open classic version</a>
  </aside>
);
