import { provideAiaoRx } from '@aiao/rx-angular';
import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { getAiaoRx } from './todo';

export const appConfig: ApplicationConfig = {
  providers: [provideZonelessChangeDetection(), provideAiaoRx(getAiaoRx)]
};
