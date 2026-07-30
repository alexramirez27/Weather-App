// model.js

const weatherKey = '9H9H3AQNFCPY4422ECDAJLNBX';
const giphyKey = 'HJvdb9X0MngO6kubZIlcTCIiIX5uVKSv';
const weatherUrl = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';
const giphyUrl = 'https://api.giphy.com/v1/gifs/translate';

export async function getCityWeather(city) {
    try {
        const response = await fetch(`${weatherUrl}${encodeURIComponent(city)}?key=${weatherKey}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();

        const tempBtn = document.querySelector('#temp-unit');
        const measBtn = document.querySelector('#meas-unit');

        let tempUpdated = data.currentConditions.temp;
        let feelsLikeUpdated = data.currentConditions.feelslike;
        if (tempBtn.textContent === 'Change to Fahrenheit') {
            tempUpdated = fahrenheitToCelsius(Number(data.currentConditions.temp));
            feelsLikeUpdated = fahrenheitToCelsius(Number(data.currentConditions.feelslike));
        }

        let windSpeedUpdated = data.currentConditions.windspeed;
        if (measBtn.textContent === 'Change to Imperial')
            windSpeedUpdated = milesToKm(Number(data.currentConditions.windspeed));

        return {
            temperature: tempUpdated,
            feelsLike: feelsLikeUpdated,
            conditions: data.currentConditions.conditions,
            humidity: data.currentConditions.humidity,
            windSpeed: windSpeedUpdated,
            precipitationChance: data.currentConditions.precipprob,
            precipitationType: data.currentConditions.preciptype,
        };
    } catch(error) {
        console.error(error);
    }
}

export async function getGifUrl(conditions) {
    try {
        const response = await fetch(`${giphyUrl}?api_key=${giphyKey}&s=${encodeURIComponent(conditions)}`);
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const resData = await response.json();
        return resData.data.images.original.url;
    } catch (error) {
        console.error(error);
    }
}

export function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5 + 32).toFixed(1);
}

export function fahrenheitToCelsius(fahrenheit) {
    return ((fahrenheit - 32) * 5 / 9).toFixed(1);
}

export function milesToKm(miles) {
    return (miles * 1.60934).toFixed(1);
}

export function kmToMiles(km) {
    return (km / 1.60934).toFixed(1);
}
