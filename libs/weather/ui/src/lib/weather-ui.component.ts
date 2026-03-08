import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherStore } from 'weather/state';

@Component({
  selector: 'lib-weather-ui',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './weather-ui.component.html',
  styleUrl: './weather-ui.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WeatherUiComponent implements OnInit {
  protected readonly store = inject(WeatherStore);

  ngOnInit(): void {
    void this.store.loadWeather();
  }
}
