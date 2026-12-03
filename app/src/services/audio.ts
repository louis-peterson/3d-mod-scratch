export type UiSound =
  | 'activate'
  | 'cancel'
  | 'notification'
  | 'error';

export interface AudioService {
  play(sound: UiSound): Promise<void>;
}

export class BrowserAudioService implements AudioService {
  async play(_sound: UiSound): Promise<void> {
    throw new Error('UI audio has not been ported yet.');
  }
}
