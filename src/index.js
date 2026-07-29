// index.js
import "./styles.css";

const myKey = '9H9H3AQNFCPY4422ECDAJLNBX';
const url = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/';

async function displayGif(conditions) {
    try {
        const response = await fetch(`https://api.giphy.com/v1/gifs/translate?api_key=${myKey}&s=${conditions}`);
        const resData = await response.json();
        img.src = resData.data.images.original.url;
    } catch (error) {
        console.error(error);
    }
}

async function getCityWeather(city) {
    try {
        const response = await fetch(`${url}${city}?key=${myKey}`);
        const json = await response.json();
        return json;
    } catch(error) {
        console.error(error);
    }
}

getCityWeather('london').then(data => {
    console.log(data);
    const temp = data.currentConditions.temp;
    console.log(`temp = ${temp}`);
});

async function getTemp(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.temp;
}

async function getFeelsLike(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.feelslike;
}

async function getConditions(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.conditions;
}

async function getHumidity(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.humidity;
}

async function getWind(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.windspeed;
}

async function getPrecChanc(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.precipprob;
}

async function getPrecType(dataPromise) {
    const data = await dataPromise;
    return data.currentConditions.preciptype;
}

function celsiusToFahrenheit(celsius) {
    return celsius * 9 / 5 + 32;
}

function fahrenheitToCelsius(fahrenheit) {
    return (fahrenheit - 32) * 5 / 9;
}

const moon = document.querySelector("#moon");
moon.style.display = "none";

function swapSvgs(active, inactive) {
    inactive.style.display = "block"
    active.parentNode.insertBefore(inactive, active);
    active.parentNode.removeChild(active);
}

function enableBrightnessModes() {
    const brightnessModes = document.querySelectorAll(".brightness-mode");
    brightnessModes.forEach((mode) => {
        mode.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");
        });
    });

    const sun = document.querySelector("#sun");
    const moon = document.querySelector("#moon");

    sun.addEventListener("click", () => swapSvgs(sun, moon));
    moon.addEventListener("click", () => swapSvgs(moon, sun));
}



enableBrightnessModes();