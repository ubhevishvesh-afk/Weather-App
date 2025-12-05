function getWeather() {
    const city = document.getElementById("cityInput").value;
    const weatherBox = document.getElementById("weather");

    if (city === "") {
        weatherBox.innerHTML = "<p>Please enter a city!</p>";
        return;
    }

    const apiKey = "d8350bae4fce516e786d6257522ae8aa";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.cod === "404") {
                weatherBox.innerHTML = "<p>City not found!</p>";
                return;
            }

            const temp = data.main.temp;
            const humidity = data.main.humidity;
            const wind = data.wind.speed;
            const icon = data.weather[0].icon; 

            weatherBox.innerHTML = `
                <div class="weather-icon">
                    <img src="https://openweathermap.org/img/wn/${icon}@2x.png" />
                </div>
                <p><span class="label">Temperature:</span> ${temp} °C</p>
                <p><span class="label">Humidity:</span> ${humidity}%</p>
                <p><span class="label">Wind Speed:</span> ${wind} km/h</p>
            `;
        })
        .catch(() => {
            weatherBox.innerHTML = "<p>Error fetching data</p>";
        });
}
