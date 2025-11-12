let input = document.querySelector(".city-input");
let button = document.querySelector("button");
let temp = document.querySelector("#temp");
let humidity = document.querySelector("#humidity");
let wind = document.querySelector("#wind");
let img = document.querySelector("#icon");
let detail = document.querySelector(".detail");

button.addEventListener("click", async () => {
  let city = input.value.trim();
  if (!city) {
    temp.innerText = "Invalid Input";
    setTimeout(() => {
      temp.innerText = "Enter City";
    }, 2000);
    humidity.innerText = "--%";
    wind.innerText = " --km/h";
    return;
  }
  temp.innerHTML = '<div class="description"></div>';
  humidity.innerText = "--%";
  wind.innerText = " --km/h";

  try {
    const response = await fetch(
      `https://api.weatherapi.com/v1/current.json?key=ee380285f91a4d0d9cf82827250306&q=${city}`
    );
    let data = await response.json();
    console.log(data);

    if (data.error) {
      img.src = "weather-news.png";
      detail.innerText = "";
      temp.innerText = "City Not Found";
      humidity.innerText = "--%";
      wind.innerText = " --km/h";
    } else {
      img.src = data.current.condition.icon;
      detail.innerText = data.current.condition.text;
      temp.innerText = data.current.temp_c + " °C";
      humidity.innerText = data.current.humidity + " %";
      wind.innerText = data.current.wind_kph + " km/h";
    }
  } catch (err) {
    temp.innerText = err + "Unable to Fetch Data";
    humidity.innerText = "--%";
    wind.innerText = " --km/h";
  }
  input.value = "";
});
