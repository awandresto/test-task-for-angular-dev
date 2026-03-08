import { fetchWeatherApi } from 'openmeteo';
import { Injectable } from '@angular/core';

// Kyiv coordinates: 50.4547°N, 30.5238°E
const PARAMS = {
  latitude: 50.4547,
  longitude: 30.5238,
  models: 'best_match',
  current: ['temperature_2m', 'relative_humidity_2m', 'is_day', 'rain', 'wind_speed_10m', 'pressure_msl'],
  timezone: 'auto',
  forecast_days: 1,
};
const baseUrl = 'https://api.open-meteo.com/v1/forecast';

@Injectable({
  providedIn: 'root',
})
export class WeatherApi {
  public async getWeather(): Promise<any> {
    const sourceData = await fetchWeatherApi(baseUrl, PARAMS);

    // Process first location. Add a for-loop for multiple locations or weather models
    const response = sourceData[0];

    // Attributes for timezone and location
    const latitude = response.latitude();
    const longitude = response.longitude();
    const elevation = response.elevation();
    const timezone = response.timezone();
    const timezoneAbbreviation = response.timezoneAbbreviation();
    const utcOffsetSeconds = response.utcOffsetSeconds();

    console.log(
      `\nCoordinates: ${latitude}°N ${longitude}°E`,
      `\nElevation: ${elevation}m`,
      `\nTimezone: ${timezone} ${timezoneAbbreviation}`,
    );

    const current = response.current()!;

    const getVar = (index: number) => {
      const rawValue = current.variables(index)?.value();

      return rawValue != null ? (Math.round(rawValue * 10) / 10).toString() : 'No data';
    };

    // Note: The order of weather variables in the URL query and the indices below need to match!
    const weatherData = {
      time: new Date((Number(current.time()) + utcOffsetSeconds) * 1000),
      temperature: getVar(0),
      humidity: getVar(1),
      current: getVar(2) === '1' ? 'Day' : 'Night',
      rain: getVar(3),
      windSpeed: getVar(4),
      pressure: getVar(5),
    };

    // The 'weatherData' object now contains a simple structure, with arrays of datetimes and weather information
    console.log(
      `\nCurrent time: ${weatherData.time}\n`,
      `\nCurrent temperature: ${weatherData.temperature}`,
      `\nCurrent relative humidity: ${weatherData.humidity}`,
      `\nCurrent is: ${weatherData.current}`,
      `\nCurrent rain: ${weatherData.rain}`,
      `\nCurrent wind speed: ${weatherData.windSpeed}`,
      `\nCurrent pressure: ${weatherData.pressure}`,
    );

    return weatherData;
  }
}
