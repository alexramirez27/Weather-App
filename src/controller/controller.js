import { getCityWeather, getGifUrl, celsiusToFahrenheit, fahrenheitToCelsius, milesToKm, kmToMiles } from "../model/model.js";
import { displayWeather, displayGif, toggleDarkMode, bindBrightnessToggle, initView } from "../view/view.js";

async function loadWeather(city) {
  try {
    const weather = await getCityWeather(city);
    displayWeather(weather);
    const gifUrl = await getGifUrl("weather");
    displayGif(gifUrl);
  } catch (error) {
    console.error(error);
  }
}

const tempBtn = document.querySelector('#temp-unit');
const measBtn = document.querySelector('#meas-unit');

tempBtn.addEventListener('click', () => {
    const temp = document.querySelector('#temperature');
    const feelsLike = document.querySelector('#feels-like');

    const tempArr = temp.textContent.split(" ");
    const feelsLikeArr = feelsLike.textContent.split(" ");

    const tempNum = Number(tempArr[0]);
    const feelsLikeNum = Number(feelsLikeArr[0]);

    let newTemp;
    let newFeelsLike;
    let unit;
    if (tempArr[1] === '°F') {
        newTemp = fahrenheitToCelsius(tempNum);
        newFeelsLike = fahrenheitToCelsius(feelsLikeNum);
        unit = 'C';
        tempBtn.textContent = 'Change to Fahrenheit';
    } else {
        newTemp = celsiusToFahrenheit(tempNum);
        newFeelsLike = celsiusToFahrenheit(feelsLikeNum);
        unit = 'F';
        tempBtn.textContent = 'Change to Celsius';
    }
    temp.textContent = `${newTemp} °${unit}`;
    feelsLike.textContent = `${newFeelsLike} °${unit}`;
})

measBtn.addEventListener('click', () => {
    const windSpeed = document.querySelector('#wind-speed');
    const windSpeedArr = windSpeed.textContent.split(" ");

    const val = Number(windSpeedArr[0]);

    let newVal;
    let unit;
    if (windSpeedArr[1] === 'mph') {
        newVal = milesToKm(val);
        unit = 'km/h';
        measBtn.textContent = 'Change to Imperial';
    } else {
        newVal = kmToMiles(val);
        unit = 'mph';
        measBtn.textContent = 'Change to Metric';
    }
    windSpeed.textContent = `${newVal} ${unit}`;
})

const form = document.querySelector('form');
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const inputCity = form.querySelector('#city');
    const p = form.querySelector('#error-paragraph');
    if (!inputCity.checkValidity()) {
        p.className = 'error';
        return;
    } else {
        p.className = 'valid';
    }
    
    loadWeather(inputCity.value).then(() => {
        const viewables = document.querySelectorAll(".viewable");
        viewables.forEach(viewable => viewable.style.visibility = 'visible');
    });
});

const resetBtn = form.querySelector('.reset-btn');
resetBtn.addEventListener('click', () => {
    const p = document.querySelector('#error-paragraph');
    p.className = 'valid';

    const viewables = document.querySelectorAll(".viewable");
    viewables.forEach(viewable => viewable.style.visibility = 'hidden');
    const inputCity = form.querySelector('#city');
    inputCity.value = '';
});

export function initApp() {
  initView();
  bindBrightnessToggle(toggleDarkMode);
}