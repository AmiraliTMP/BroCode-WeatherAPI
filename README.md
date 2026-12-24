# Weather App 🌤️

A beginner-friendly weather application built with **HTML, CSS, and Vanilla JavaScript**.

The app allows users to search for a city and view its current weather using the [OpenWeatherMap Current Weather API](https://openweathermap.org/current).

This is an educational project. Its purpose is to practice browser JavaScript, DOM manipulation, asynchronous requests, API responses, and basic error handling without using frameworks or build tools.

## Features

- Search for current weather by city name.
- Display the city name and temperature in Celsius.
- Display humidity and a human-readable weather description.
- Show an emoji that corresponds to the weather condition.
- Handle empty input and API request errors.
- Update the page dynamically without reloading it.

## Project structure

```text
weather-app/
│
├── index.html          # HTML page structure
├── style.css           # Application styling
├── script.js           # Weather API and application logic
│
├── README.md           # Project documentation
├── .gitignore          # Files excluded from Git
│
└── config.js           # Optional local API configuration
```

`config.js` is optional. If you use it, load it before `script.js` in `index.html`. It is a plain JavaScript file, not an environment-variable system.

## Technologies

- **HTML5** — page structure and form elements.
- **CSS3** — layout, colors, typography, and weather result styling.
- **Vanilla JavaScript (ES6+)** — application behavior and DOM updates.
- **Fetch API** — HTTP requests to OpenWeatherMap.
- **OpenWeatherMap API** — current weather data.

No frameworks, package managers, build tools, or third-party JavaScript dependencies are required.

## How the application works

1. The browser loads `index.html`.
2. The HTML loads `style.css` and the JavaScript files.
3. JavaScript selects the form, city input, and result card from the DOM.
4. When the form is submitted, the event handler prevents the default page reload.
5. The app reads and validates the city name.
6. `getWeatherData()` sends a request to OpenWeatherMap using `fetch()`.
7. The response is checked. If the request fails, an error is thrown.
8. If the request succeeds, its JSON body is parsed into a JavaScript object.
9. `displayWeatherInfo()` extracts the required values, creates HTML elements, and adds them to the result card.
10. `getWeatherEmoji()` selects an emoji based on the weather condition ID.

## JavaScript concepts explained

### 1. Selecting DOM elements

```js
const weatherForm = document.querySelector(".weatherForm");
const cityInput = document.querySelector(".cityInput");
const card = document.querySelector(".card");
```

`document.querySelector()` searches the HTML document using a CSS selector and returns the first matching element. These references allow JavaScript to listen for form submission and update the result card.

### 2. Event listeners and form submission

```js
weatherForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  // ...
});
```

`addEventListener()` registers a callback that runs when an event occurs. Here, the event is `submit`.

`event.preventDefault()` stops the browser's default form submission behavior, which would otherwise reload or navigate the page. The callback is marked `async` because it needs to wait for the API request.

### 3. Reading and validating user input

```js
const city = cityInput.value.trim();

if (city) {
  // Request weather data
} else {
  displayError("Please enter a city!");
}
```

- `.value` reads what the user typed.
- `.trim()` removes whitespace at the beginning and end.
- The `if` statement prevents an empty search from being sent.

### 4. Async/await and the Fetch API

```js
const response = await fetch(apiUrl);

if (!response.ok) {
  throw new Error("Could not fetch weather data");
}

return await response.json();
```

`fetch()` sends an HTTP request and returns a Promise. `await` pauses the current async function until the Promise settles.

An important detail: `fetch()` does not automatically throw an error for HTTP responses such as 404 or 401. Checking `response.ok` handles unsuccessful HTTP statuses.

`response.json()` reads the response body and parses its JSON into a JavaScript value.

### 5. try/catch and error handling

```js
try {
  const weatherData = await getWeatherData(city);
  displayWeatherInfo(weatherData);
} catch (error) {
  displayError(error.message);
}
```

The `try` block contains code that may fail. If the request or JSON parsing throws an error, execution moves to `catch`.

This allows the app to show a useful message instead of leaving the user without feedback.

### 6. Template literals and URL encoding

```js
const apiUrl =
  `https://api.openweathermap.org/data/2.5/weather` +
  `?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;
```

Template literals use backticks and `${...}` to insert values into strings.

`encodeURIComponent(city)` encodes spaces and special characters so the city name can safely be included in a URL query parameter.

The `units=metric` parameter asks OpenWeatherMap to return temperature in Celsius.

### 7. Destructuring an API response

```js
const {
  name: city,
  main: { temp, humidity },
  weather: [{ description, id }],
} = data;
```

This is JavaScript object and array destructuring. It extracts the properties needed by the interface:

- `name` is renamed to the local variable `city`.
- `temp` is the temperature.
- `humidity` is relative humidity, expressed as a percentage.
- `description` is the readable weather condition.
- `id` is the numeric weather condition code.

The nested syntax follows the structure of the OpenWeatherMap response.

### 8. Creating and updating DOM elements

```js
const cityDisplay = document.createElement("h1");
cityDisplay.textContent = city;
cityDisplay.classList.add("cityDisplay");
card.appendChild(cityDisplay);
```

- `document.createElement()` creates a new HTML element.
- `.textContent` sets its text.
- `.classList.add()` attaches a CSS class.
- `.appendChild()` inserts it into another element.

The app clears the result card before displaying a new result so that old results do not accumulate.

Using `textContent` for user-provided or API-provided text also avoids interpreting that text as HTML markup.

### 9. switch(true) and condition ranges

```js
switch (true) {
  case weatherId >= 200 && weatherId < 300:
    return "⛈️";
  case weatherId === 800:
    return "☀️";
  default:
    return "🌍";
}
```

The `switch` expression is `true`, so each `case` is evaluated as a Boolean condition. The first matching condition returns its emoji.

The condition ID ranges are based on OpenWeatherMap's weather condition codes.

### 10. CSS classes and presentation

JavaScript adds classes such as `cityDisplay`, `temperatureDisplay`, and `weatherEmoji`. The stylesheet defines how those elements look.

This separation keeps the responsibilities clear:

- HTML describes the page structure.
- CSS controls presentation.
- JavaScript controls behavior and updates the page.

## API configuration

This project uses the [OpenWeatherMap Current Weather API](https://openweathermap.org/current).

1. Create an account at [OpenWeatherMap](https://openweathermap.org/).
2. Generate an API key.
3. Configure the key locally using one of the approaches below.

### Option A: Keep the key in script.js

For a very small local learning exercise, you can set the key directly:

```js
const apiKey = "5e7cab685cff033b534f279364d8a3a6";
```

Replace the placeholder with your own key.

### Option B: Use a separate config.js file

Create `config.js` in the project root:

```js
// Local configuration for this project.
const API_KEY = "YOUR_OPENWEATHERMAP_API_KEY";
```

Load it before `script.js` in `index.html`:

```html
<script src="config.js"></script>
<script src="script.js"></script>
```

Then, in `script.js`, use:

```js
const apiKey = API_KEY;
```

You can add `config.js` to `.gitignore` so it is not included in your Git commits. Other people who clone the project will need to create their own local `config.js`.

> **Security warning:** Neither approach keeps the key secret. Browser JavaScript and files served to the browser can be inspected by visitors. A separate `config.js` file and `.gitignore` only help keep the file out of your Git commits; they do not protect a deployed website's key. For a public deployment, use a backend or serverless function to make the API request without exposing the key. If a key has already been published, revoke or regenerate it and review its usage.

Do not put a real API key in this README or commit it to a public repository.

## Run locally

1. Download or clone the repository.
2. Add your own API key using one of the configuration approaches above.
3. Open `index.html` in a browser.

You can also use a simple local development server if your editor already provides one, but this project does not require installing a framework or build tool.

## Learning goals

After exploring this project, you should be able to explain:

- How HTML elements are selected and updated with the DOM.
- How form events and event listeners work.
- Why `preventDefault()` is useful when handling forms.
- How Promises, `async`, `await`, and `fetch()` work together.
- How to parse JSON returned by an API.
- How to handle errors with `throw`, `try`, and `catch`.
- How destructuring, template literals, and conditional logic work.
- How JavaScript-created elements can be styled with CSS classes.

## Possible improvements

- Add a loading indicator while the request is in progress.
- Add a control to switch between Celsius and Fahrenheit.
- Show wind speed, feels-like temperature, and sunrise/sunset.
- Improve the layout for smaller screens.
- Add a forecast using an appropriate weather API endpoint.
- Move API requests to a backend before deploying publicly.

## License

This project is available for educational use. Add a license file if you want to specify formal reuse and distribution terms.
