// Weather Functionality
document.getElementById("getWeather").addEventListener("click", () => {
  const city = document.getElementById("city").value;
  const result = document.getElementById("weather-result");

  if (!city) {
    result.textContent = "Please enter a city name.";
    return;
  }

  // Step 1: Get latitude & longitude for the city
  fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`)
    .then(res => res.json())
    .then(data => {
      if (!data.results || data.results.length === 0) {
        result.textContent = "City not found!";
        return;
      }

      let lat = data.results[0].latitude;
      let lon = data.results[0].longitude;

      // Step 2: Get weather for the coordinates
      return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    })
    .then(res => res.json())
    .then(data => {
      if (data && data.current_weather) {
        result.textContent = `Weather in ${city}: ${data.current_weather.temperature}°C, ${data.current_weather.windspeed} km/h winds`;
      }
    })
    .catch(() => {
      result.textContent = "Error fetching weather data.";
    });
});

// Fun Fact Functionality
document.getElementById("getFact").addEventListener("click", () => {
  fetch("https://uselessfacts.jsph.pl/random.json?language=en")
    .then(res => res.json())
    .then(data => {
      document.getElementById("fact-result").textContent = data.text;
    })
    .catch(() => {
      document.getElementById("fact-result").textContent = "Could not fetch a fun fact.";
    });
});


