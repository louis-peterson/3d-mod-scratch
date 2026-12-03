export interface OverlayState {
  title: string;
  message: string;
}

type OverlayListener = (overlay: OverlayState | null) => void;

export class OverlayService {
  private current: OverlayState | null = null;
  private readonly listeners = new Set<OverlayListener>();

  getCurrent = (): OverlayState | null => this.current;

  subscribe = (listener: OverlayListener): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  show(overlay: OverlayState): void {
    this.current = overlay;
    this.emit();
  }

  dismiss(): void {
    this.current = null;
    this.emit();
  }

  private emit(): void {
    for (const listener of this.listeners) listener(this.current);
  }
}

export const overlayService = new OverlayService();
