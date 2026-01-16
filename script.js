// Insert your OpenWeather API key here
const API_KEY = "YOUR_API_KEY";

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

const weatherCard = document.getElementById("weatherCard");
const cityName = document.getElementById("cityName");
const temp = document.getElementById("temp");
const desc = document.getElementById("desc");
const humidity = document.getElementById("humidity");

async function getWeather() {
  const city = cityInput.value.trim();
  if (!city) return;

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=imperial`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      cityName.textContent = "City not found";
      temp.textContent = "";
      desc.textContent = "";
      humidity.textContent = "";
      weatherCard.classList.remove("hidden");
      return;
    }

    cityName.textContent = data.name;
    temp.textContent = `Temperature: ${data.main.temp}°F`;
    desc.textContent = `Condition: ${data.weather[0].description}`;
    humidity.textContent = `Humidity: ${data.main.humidity}%`;

    weatherCard.classList.remove("hidden");

  } catch (error) {
    cityName.textContent = "Error fetching data";
    temp.textContent = "";
    desc.textContent = "";
    humidity.textContent = "";
    weatherCard.classList.remove("hidden");
  }
}

searchBtn.addEventListener("click", getWeather);
