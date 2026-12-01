import { AstriaxApi } from '../main/preload';

declare global {
  interface Window {
    astriaxApi?: AstriaxApi;
  }
}

export {};
