const apiKey = "f8532bb99bbe9e67692bda8cffc92bf4"; 

const errorMsg = document.getElementById("errorMsg");

async function getWeather() {
  const city = document.getElementById("cityInput").value.trim();
  errorMsg.innerText = "";

  if (!city) {
    errorMsg.innerText = "⚠ Please enter a city name";
    return;
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API Error");
    }

    const data = await response.json();

    if (data.cod !== 200) {
      errorMsg.innerText = "❌ " + data.message;
      return;
    }

    displayWeather(data);

  } catch (error) {
    errorMsg.innerText = "⚠ Failed to fetch data. Check API key or internet.";
  }
}

function getLocationWeather() {
  errorMsg.innerText = "";

  if (!navigator.geolocation) {
    errorMsg.innerText = "Geolocation not supported";
    return;
  }

  navigator.geolocation.getCurrentPosition(async (position) => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;

    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        errorMsg.innerText = "❌ " + data.message;
        return;
      }

      displayWeather(data);

    } catch (error) {
      errorMsg.innerText = "⚠ Location fetch failed";
    }
  }, () => {
    errorMsg.innerText = "❌ Location permission denied";
  });
}

function displayWeather(data) {
  document.getElementById("city").innerText = data.name;
  document.getElementById("temp").innerText = `Temperature: ${data.main.temp}°C`;
  document.getElementById("condition").innerText = `Condition: ${data.weather[0].main}`;
  document.getElementById("humidity").innerText = `Humidity: ${data.main.humidity}%`;
  document.getElementById("wind").innerText = `Wind Speed: ${data.wind.speed} km/h`;
}