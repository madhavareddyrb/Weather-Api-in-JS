document.addEventListener("DOMContentLoaded", () => {
  const cityInput = document.getElementById("city-input");
  const getWeatherBtn = document.getElementById("get-weather-btn");
  const weatherInfo = document.getElementById("weather-info");
  const cityNameDisplay = document.getElementById("city-name");
  const tempratureDisplay = document.getElementById("temperature");
  const descriptionDisplay = document.getElementById("description");
  const errorMessage = document.getElementById("error-message");

  const API_KEY = "161e6fe369de55b65f67c962e158c2a5"; // env variables

  getWeatherBtn.addEventListener("click", async () => {
    const cityName = cityInput.value.trim();
    if (!cityName) return; // empty string is false
    // it may throw an error
    // server/database is always in another continent so we need to wait so we use await here
    

try {
  const weatherData = await fetchWeatherData(cityName);
  displayWeatherData(weatherData);

} catch (error) {
  showError();
}

  })

  async function fetchWeatherData(cityName){
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${API_KEY}`;

    const response = await fetch(url); // instand of promise in async await is good here to catch data like promise chain

    if (!response.ok){
      throw new Error ("City Not Found"); 
    }
    const data = await response.json() // proper object to get values
    return data;
    
  }

  function displayWeatherData(data){
    console.log(data);

    const {name, main, weather} = data ;
    cityNameDisplay.textContent = name;
    tempratureDisplay.textContent = `Temperature : ${main.temp}`;
    descriptionDisplay.textContent = `Weather : ${weather[0].description}`;
 
    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');

  }

  function showError(){
    weatherInfo.classList.remove('hidden');
    errorMessage.classList.add('hidden');
  }


}); // Dom

