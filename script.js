const apiKey = "d8c5e2330ed6780c5564ef073a771fcc";

// Get weather by city name
function getWeatherByCity() {
  const city = document.getElementById("cityInput").value.trim();

  if (city === "") {
    alert("Please enter a city name");
    return;
  }

  const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`;

  fetchWeather(url);
}

// Get weather by current location
function getWeatherByLocation() {
  if (!navigator.geolocation) {
    alert("Geolocation not supported by your browser");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      const url =
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

      fetchWeather(url);
    },
    () => {
      alert("Location access denied");
    }
  );
}

// Fetch weather data
function fetchWeather(url) {
  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error("City not found or API error");
      }
      return response.json();
    })
    .then((data) => {
      document.getElementById("cityName").innerText =
        `${data.name}, ${data.sys.country}`;

      document.getElementById("temperature").innerText =
        `🌡️ Temperature: ${data.main.temp} °C`;

      document.getElementById("feelsLike").innerText =
        `🤔 Feels Like: ${data.main.feels_like} °C`;

      document.getElementById("condition").innerText =
        `☁️ Condition: ${data.weather[0].description}`;

      document.getElementById("humidity").innerText =
        `💧 Humidity: ${data.main.humidity}%`;

      document.getElementById("wind").innerText =
        `🌬️ Wind Speed: ${data.wind.speed} m/s`;
    })
    .catch((error) => {
      alert(error.message);
    });
}
