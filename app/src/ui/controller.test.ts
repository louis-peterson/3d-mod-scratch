import { describe, expect, it, vi } from 'vitest';
import { AppController } from './controller';

describe('AppController', () => {
  it('notifies subscribers with clamped progress updates', () => {
    const controller = new AppController();
    const listener = vi.fn();
    const unsubscribe = controller.subscribe(listener);

    controller.setProgress('loading-project', 1.5);

    expect(controller.getState()).toEqual({
      phase: 'loading-project',
      progress: 1,
      error: null
    });
    expect(listener).toHaveBeenCalledWith(controller.getState());
    unsubscribe();
  });

  it('stores explicit startup errors', () => {
    const controller = new AppController();

    controller.setError(new Error('Runtime missing'));

    expect(controller.getState()).toMatchObject({
      phase: 'error',
      error: 'Runtime missing'
    });
  });
});
