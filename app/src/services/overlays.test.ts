import { describe, expect, it, vi } from 'vitest';
import { OverlayService } from './overlays';

describe('OverlayService', () => {
  it('publishes the current overlay and dismissals', () => {
    const service = new OverlayService();
    const listener = vi.fn();
    service.subscribe(listener);

    service.show({ title: 'Help', message: 'Editor help placeholder' });
    service.dismiss();

    expect(listener).toHaveBeenNthCalledWith(1, {
      title: 'Help',
      message: 'Editor help placeholder'
    });
    expect(listener).toHaveBeenNthCalledWith(2, null);
  });
});
