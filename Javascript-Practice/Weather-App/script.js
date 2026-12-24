const city = document.getElementById("city");
const btn = document.getElementById("btn");
const weatherBox = document.getElementById("weatherBox");
const errorBox = document.getElementById("errorBox");

function takeData() {
  const input = city.value.trim();
  const address = `https://wttr.in/${input}?format=j1`;
  if (input === "") {
    errorBox.textContent = "Please Enter City";
    return;
  }
  errorBox.textContent = "";
  getData(address);
  city.value = "";
}
async function getData(address) {
  try {
    weatherBox.textContent = "loading...";
    const response = await fetch(address);
    if (!response.ok) {
      errorBox.textContent = "city not found";
      weatherBox.textContent = "";
      return;
    }
    const data = await response.json();
    const weather = data.current_condition[0].temp_C;
    const humidity = data.current_condition[0].humidity;
    const description = data.current_condition[0].weatherDesc[0].value;
    const feelsLike = data.current_condition[0].FeelsLikeC;
    weatherBox.innerHTML = `
    <div class="stat-row stat-temp"><i class="fa-solid fa-temperature-half"></i> Temperature: ${weather}°C</div>
    <div class="stat-row stat-feels"><i class="fa-solid fa-face-smile"></i> Feels like: ${feelsLike}°C</div>
    <div class="stat-row stat-humidity"><i class="fa-solid fa-droplet"></i> Humidity: ${humidity}%</div>
    <div class="stat-row stat-desc"><i class="fa-solid fa-cloud-sun"></i> Description: ${description}</div>`;
  } catch (error) {
    errorBox.textContent = "City not found or no internet. Try again.";
    console.log(error.message);
    weatherBox.textContent = "";
  }
}
btn.addEventListener("click", takeData);
