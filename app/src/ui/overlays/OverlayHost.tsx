import { useEffect, useState } from 'preact/hooks';
import { overlayService, type OverlayState } from '../../services/overlays';

export const OverlayHost = () => {
  const [overlay, setOverlay] = useState<OverlayState | null>(
    overlayService.getCurrent()
  );

  useEffect(() => overlayService.subscribe(setOverlay), []);

  if (!overlay) return null;

  return (
    <div class="overlay-backdrop" role="presentation">
      <section
        class="overlay-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="overlay-title"
      >
        <h2 id="overlay-title">{overlay.title}</h2>
        <p>{overlay.message}</p>
        <button type="button" onClick={() => overlayService.dismiss()}>
          Close
        </button>
      </section>
    </div>
  );
};
