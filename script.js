const apiKey = "dfa9bddf105b4c4fb65184537261908";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const description = document.getElementById("description");

const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const pressure = document.getElementById("pressure");

const weatherResult = document.getElementById("weatherResult");


// ===============================
// GET WEATHER
// ===============================

async function getWeather() {

    const city = cityInput.value.trim();

    if (city === "") {
        showError("Please enter a city name.");
        return;
    }


    // ===============================
    // LOADING
    // ===============================

    searchBtn.disabled = true;
    searchBtn.textContent = "Loading...";

    weatherResult.classList.remove("error-animation");
    weatherResult.classList.add("loading");


    try {

        const url =
            `https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${city}&aqi=no`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        console.log(data);


        // ===============================
        // MAIN WEATHER
        // ===============================

        cityName.textContent =
            `${data.location.name}, ${data.location.country}`;

        temperature.textContent =
            `${Math.round(data.current.temp_c)}°C`;

        description.textContent =
            data.current.condition.text;


        // ===============================
        // WEATHER ICON
        // ===============================

        weatherIcon.src =
            "https:" + data.current.condition.icon;

        weatherIcon.alt =
            data.current.condition.text;


        // ===============================
        // WEATHER DETAILS
        // ===============================

        feelsLike.textContent =
            `${Math.round(data.current.feelslike_c)}°C`;

        humidity.textContent =
            `${data.current.humidity}%`;

        wind.textContent =
            `${data.current.wind_kph} km/h`;

        pressure.textContent =
            `${data.current.pressure_mb} hPa`;


        // ===============================
        // SUCCESS ANIMATION
        // ===============================

        weatherResult.classList.remove("loading");
        weatherResult.classList.add("success-animation");


        setTimeout(() => {
            weatherResult.classList.remove("success-animation");
        }, 500);


    } catch (error) {

        showError("City not found. Please enter a valid city.");


        console.error(error);

    } finally {

        searchBtn.disabled = false;
        searchBtn.textContent = "Search";

    }
}


// ===============================
// ERROR FUNCTION
// ===============================

function showError(message) {

    weatherResult.classList.remove("loading");

    weatherResult.classList.remove("error-animation");

    // Reset values

    cityName.textContent = "City not found";

    temperature.textContent = "--°C";

    description.textContent = message;

    weatherIcon.src = "";

    feelsLike.textContent = "--°C";

    humidity.textContent = "--%";

    wind.textContent = "-- km/h";

    pressure.textContent = "-- hPa";


    // Error animation

    void weatherResult.offsetWidth;

    weatherResult.classList.add("error-animation");


    setTimeout(() => {
        weatherResult.classList.remove("error-animation");
    }, 500);
}


// ===============================
// SEARCH BUTTON
// ===============================

searchBtn.addEventListener(
    "click",
    getWeather
);


// ===============================
// ENTER KEY
// ===============================

cityInput.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Enter") {
            getWeather();
        }

    }
);