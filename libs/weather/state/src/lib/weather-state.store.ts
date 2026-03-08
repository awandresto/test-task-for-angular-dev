import { inject, Injectable, signal } from '@angular/core';
import { WeatherApi } from './weather-state.api';
import { WeatherData } from './weather-state.models';

@Injectable({ providedIn: 'root' })
export class WeatherStore {
  private readonly weatherApi = inject(WeatherApi);

  private readonly weather = signal<WeatherData | null>(null);
  private readonly loading = signal(false);
  private readonly error = signal<string | null>(null);

  public async loadWeather(): Promise<void> {
    this.loading.set(true);
    this.error.set(null);

    try {
      const result = await this.weatherApi.getWeather();
      this.weather.set(result);
    } catch {
      this.error.set('Failed to load weather');
    } finally {
      this.loading.set(false);
    }
  }
}
