const apiKey = '6ffd83beda05163f0ee787d7ea0b907a';

// DOM cache
const cityNameEl = document.querySelector(".city-name");
const dateTextEl = document.querySelector(".date-text");
const tempTextEl = document.querySelector(".temperature");
const conditionTextEl = document.querySelector(".condition");
const humidityTextEl = document.querySelector("#humidity");
const windTextEl = document.querySelector("#wind");
const feelsLikeTextEl = document.querySelector("#feels");
const iconEl = document.getElementById('weatherIcon');
const errorMsgEl = document.querySelector('.error-message');
const form = document.getElementById('search-form');
const input = document.getElementById('search-input');

document.addEventListener('DOMContentLoaded', () => {
    loadWeather();
});

form.addEventListener('submit', e => {
    e.preventDefault();
    const city = input.value.trim().toLowerCase();
    if (city) loadWeather(city);
});

async function loadWeather(city = 'tashkent') {
    hideError();

    try {
        const data = await getWeatherData(city);

        if (data.cod !== 200) {
            throw new Error(data.message);
        }

        displayWeather(data);

    } catch (err) {
        displayError(err.message);
    }
}

async function getWeatherData(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`;

    const res = await fetch(url);

    if (!res.ok) {
        throw new Error(res.statusText);
    }

    return res.json();
}

function displayWeather(data) {
    cityNameEl.textContent = data.name;
    dateTextEl.textContent = formatDate(data.dt);
    tempTextEl.innerHTML = `${kelvinToC(data.main.temp)}&deg;C`;
    conditionTextEl.textContent = data.weather[0].description;
    humidityTextEl.textContent = `${data.main.humidity}%`;
    windTextEl.textContent = `${data.wind.speed} m/s`;
    feelsLikeTextEl.innerHTML = `${kelvinToC(data.main.feels_like)}&deg;C`;
    iconEl.src = `icons/${data.weather[0].icon}.png`;
}

function kelvinToC(k) {
    return (k - 273.15).toFixed(1);
}

function formatDate(dt) {
    const d = new Date(dt * 1000);

    return `${d.toLocaleDateString("en-GB", { weekday: "long" })}, 
${d.toLocaleDateString("en-GB", { day: "numeric" })} 
${d.toLocaleDateString("en-GB", { month: "long" })}`;
}

function displayError(msg) {
    errorMsgEl.textContent = msg;
    errorMsgEl.classList.add("show");
}

function hideError() {
    errorMsgEl.textContent = '';
    errorMsgEl.classList.remove("show");
}