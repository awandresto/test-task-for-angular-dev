import { ChangeDetectionStrategy, Component, OnInit, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherStore } from 'weather/state';
import { BlockBuilderComponent, BlockBuilderData } from 'block-builder';

@Component({
  selector: 'lib-weather-ui',
  imports: [CommonModule, BlockBuilderComponent],
  templateUrl: './weather-ui.component.html',
  styleUrl: './weather-ui.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherUiComponent implements OnInit {
  protected readonly store = inject(WeatherStore);

  public data = computed<BlockBuilderData>(() => {
    const weather = this.store.weather();

    if (!weather) return {} as BlockBuilderData;

    return {
      city: weather.city,
      time: weather.time.toLocaleString(),
      temperature: weather.temperature,
      humidity: weather.humidity,
      current: weather.current,
      rain: weather.rain,
      windSpeed: weather.windSpeed,
      pressure: weather.pressure,
    };
  });

  public ngOnInit(): void {
    void this.store.loadWeather();
  }
}
