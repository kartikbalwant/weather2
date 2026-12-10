
// 1. Select HTML elements
let input = document.querySelector(".input");
let btn = document.querySelector(".btn");
let symbol = document.querySelector(".symbol");
let city = document.querySelector(".city");
let temp = document.querySelector(".temp");
let weather = document.querySelector(".wet");
let humidity = document.querySelector(".him");
let speed = document.querySelector(".speed");

// 2. Button click event
btn.addEventListener("click", function () {

    let cityname = input.value.trim();

    if (cityname === "") {
        alert("Please enter city name");
        return;
    }

    // 3. Get city coordinates
    let geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityname)}&count=1&language=en&format=json`;

    fetch(geoURL)
        .then(function (response) {
            if (!response.ok) {
                throw new Error("City search failed");
            }
            return response.json();
        })

        .then(function (data) {

            if (!data.results || data.results.length === 0) {
                alert("City not found!");
                return;
            }

            let cityData = data.results[0];

            city.innerText = cityData.name + ", " + cityData.country;

            // 4. Get weather using latitude and longitude
            let weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${cityData.latitude}&longitude=${cityData.longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&wind_speed_unit=kmh`;

            return fetch(weatherURL);
        })

        .then(function (response) {

            if (!response) return;

            if (!response.ok) {
                throw new Error("Weather data unavailable");
            }

            return response.json();
        })

        .then(function (data) {

            if (!data) return;

            let current = data.current;

            // 5. Update weather information
            temp.innerText = current.temperature_2m + "°C";
            humidity.innerText = current.relative_humidity_2m + "%";
            speed.innerText = current.wind_speed_10m + " km/h";

            // 6. Weather condition
            let code = current.weather_code;

            if (code === 0) {
                weather.innerText = "Clear Sky";
                symbol.innerHTML = '<i class="fa-solid fa-sun"></i>';
            }
            else if (code <= 3) {
                weather.innerText = "Partly Cloudy";
                symbol.innerHTML = '<i class="fa-solid fa-cloud-sun"></i>';
            }
            else if (code <= 48) {
                weather.innerText = "Foggy";
                symbol.innerHTML = '<i class="fa-solid fa-smog"></i>';
            }
            else if (code <= 67) {
                weather.innerText = "Rainy";
                symbol.innerHTML = '<i class="fa-solid fa-cloud-rain"></i>';
            }
            else if (code <= 77) {
                weather.innerText = "Snowy";
                symbol.innerHTML = '<i class="fa-solid fa-snowflake"></i>';
            }
            else if (code <= 82) {
                weather.innerText = "Rain Showers";
                symbol.innerHTML = '<i class="fa-solid fa-cloud-showers-heavy"></i>';
            }
            else if (code <= 99) {
                weather.innerText = "Thunderstorm";
                symbol.innerHTML = '<i class="fa-solid fa-cloud-bolt"></i>';
            }
            else {
                weather.innerText = "Unknown";
            }

        })

        .catch(function (error) {
            console.log("Error:", error);
            alert("Something went wrong. Please try again.");
        });

});
