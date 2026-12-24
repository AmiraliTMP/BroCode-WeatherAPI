// ==========================================
// WEATHER APP
// A learning project using browser JavaScript,
// the Fetch API, async/await, and the DOM.
// ==========================================

// 1. SELECT THE HTML ELEMENTS WE NEED
// querySelector returns the first element matching the supplied CSS selector.
const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");

// 2. API CONFIGURATION
// Replace this placeholder with your own OpenWeatherMap API key when testing.
// IMPORTANT: A key placed in browser JavaScript is visible to every visitor.
// Do not treat this as a secure way to store a secret in a public website.
const apiKey = "WEATHER_API_KEY";

// 3. LISTEN FOR FORM SUBMISSION
// The callback is async because it needs to wait for the API request.
weatherForm.addEventListener("submit", async (event) => {
  // Stop the browser's default form submission, which would reload the page.
  event.preventDefault();

  // Read the input and remove whitespace from the beginning and end.
  const city = cityInput.value.trim();

  // Do not make an API request if the input is empty.
  if (city) {
    try {
      // Wait for the weather data, then pass it to the UI-rendering function.
      const weatherData = await getWeatherData(city);
      displayWeatherInfo(weatherData);
    } catch (error) {
      // Log technical details for development and show a readable message.
      console.error(error);
      displayError(error.message);
    }
  } else {
    // Give feedback when the user submits an empty input.
    displayError("Please enter a city!");
  }
});

// 4. FETCH WEATHER DATA FROM OPENWEATHERMAP
async function getWeatherData(city) {
  // encodeURIComponent safely encodes spaces and special characters in city names.
  // units=metric asks the API to return Celsius instead of Kelvin.
  const apiUrl =
    `https://api.openweathermap.org/data/2.5/weather` +
    `?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

  // fetch sends the HTTP request. await pauses this function until it responds.
  const response = await fetch(apiUrl);

  // fetch only rejects for network-level failures; HTTP errors need this check.
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error(
        "City not found. Please check the spelling and try again.",
      );
    }

    if (response.status === 401) {
      throw new Error("The API key is invalid or has not been activated.");
    }

    throw new Error("Could not fetch weather data. Please try again.");
  }

  // Convert the JSON response body into a JavaScript object.
  return await response.json();
}

// 5. DISPLAY THE WEATHER INFORMATION
function displayWeatherInfo(data) {
  // Destructure the fields we need from the API response.
  // 'name' is renamed to 'city' to make its purpose clearer in this function.
  const {
    name: city,
    main: { temp, humidity },
    weather: [{ description, id }],
  } = data;

  // Clear the previous result and reveal the card.
  card.textContent = "";
  card.style.display = "flex";

  // Create HTML elements using the DOM instead of writing raw HTML strings.
  const cityDisplay = document.createElement("h1");
  const temperatureDisplay = document.createElement("p");
  const humidityDisplay = document.createElement("p");
  const descriptionDisplay = document.createElement("p");
  const weatherEmoji = document.createElement("p");

  // Set each element's visible text.
  cityDisplay.textContent = city;
  temperatureDisplay.textContent = `${temp.toFixed(1)}°C`;
  humidityDisplay.textContent = `Humidity: ${humidity}%`;
  descriptionDisplay.textContent = description;
  weatherEmoji.textContent = getWeatherEmoji(id);

  // Add CSS classes so style.css can control each element's appearance.
  cityDisplay.classList.add("cityDisplay");
  temperatureDisplay.classList.add("temperatureDisplay");
  humidityDisplay.classList.add("humidityDisplay");
  descriptionDisplay.classList.add("descriptionDisplay");
  weatherEmoji.classList.add("weatherEmoji");

  // Append the elements to the card in the order they should appear.
  card.appendChild(cityDisplay);
  card.appendChild(temperatureDisplay);
  card.appendChild(humidityDisplay);
  card.appendChild(descriptionDisplay);
  card.appendChild(weatherEmoji);
}

// 6. CHOOSE AN EMOJI BASED ON THE OPENWEATHERMAP CONDITION ID
function getWeatherEmoji(weatherId) {
  // OpenWeatherMap groups condition IDs into ranges.
  // switch(true) lets each case evaluate a Boolean condition.
  switch (true) {
    case weatherId >= 200 && weatherId < 300:
      return "⛈️"; // Thunderstorm

    case weatherId >= 300 && weatherId < 400:
      return "🌧️"; // Drizzle

    case weatherId >= 500 && weatherId < 600:
      return "🌧️"; // Rain

    case weatherId >= 600 && weatherId < 700:
      return "❄️"; // Snow

    case weatherId >= 700 && weatherId < 800:
      return "🌫️"; // Atmosphere: fog, mist, haze, etc.

    case weatherId === 800:
      return "☀️"; // Clear sky

    case weatherId > 800 && weatherId < 900:
      return "☁️"; // Clouds

    default:
      return "🌍"; // Fallback for an unknown condition ID
  }
}

// 7. DISPLAY AN ERROR MESSAGE
function displayError(message) {
  // Create a paragraph and place the supplied error message inside it.
  const errorDisplay = document.createElement("p");
  errorDisplay.textContent = message;
  errorDisplay.classList.add("errorDisplay");

  // Remove any previous result, reveal the card, and show the error.
  card.textContent = "";
  card.style.display = "flex";
  card.appendChild(errorDisplay);
}
