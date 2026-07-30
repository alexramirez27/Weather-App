const weatherGif = document.querySelector(".container-gif img");
const sun = document.querySelector("#sun");
const moon = document.querySelector("#moon");

export function displayWeather(weather) {
    console.log(weather);

    const temp = document.querySelector('#temperature');
    const feelsLike = document.querySelector('#feels-like');
    const conditions = document.querySelector('#conditions');
    const humidity = document.querySelector('#humidity');
    const windSpeed = document.querySelector('#wind-speed');
    const precipChance = document.querySelector('#precip-chance');
    const precipType = document.querySelector('#precip-type');

    const tempBtn = document.querySelector('#temp-unit');
    const measBtn = document.querySelector('#meas-unit');

    let tempUnit = 'F';
    let measUnit = 'mph';    

    if (tempBtn.textContent === 'Change to Fahrenheit') tempUnit = 'C';
    if (measBtn.textContent === 'Change to Imperial') measUnit = 'km/h';

    temp.textContent = `${weather.temperature} °${tempUnit}`;
    feelsLike.textContent = `${weather.feelsLike} °${tempUnit}`;

    conditions.textContent = weather.conditions;
    humidity.textContent = `${weather.humidity}%`;

    windSpeed.textContent = `${weather.windSpeed} ${measUnit}`;

    precipChance.textContent = `${weather.precipitationChance}%`;
    precipType.textContent = weather.precipitationType === null ? "N/A" : weather.precipitationType;
}

export function displayGif(url) {
    weatherGif.src = url; 
}

export function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");

    const darkModeEnabled = document.body.classList.contains("dark-mode");

    sun.style.display = darkModeEnabled ? "none" : "block";
    moon.style.display = darkModeEnabled ? "block" : "none";
}

export function bindBrightnessToggle(handler) {
    sun.addEventListener("click", handler);
    moon.addEventListener("click", handler);
}

export function initView() {
    moon.style.display = "none";

    const viewables = document.querySelectorAll(".viewable");
    viewables.forEach(viewable => viewable.style.visibility = 'hidden');
}