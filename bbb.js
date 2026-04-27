const API_KEY = "9843bc6c01bfff2b546b323412fc4a9f";

/* быстрый выбор */
function quickCity(city){
  document.getElementById("cityInput").value = city;
  getWeather();
}

/* иконки */
function getIcon(main){
  if(main.includes("cloud")) return "☁️";
  if(main.includes("rain")) return "🌧️";
  if(main.includes("clear")) return "☀️";
  if(main.includes("snow")) return "❄️";
  return "🌍";
}

/* фон */
function setBackground(main, isNight){
  const body = document.body;

  if(isNight){
    body.style.background = "linear-gradient(135deg,#0f2027,#203a43,#2c5364)";
    return;
  }

  if(main.includes("cloud")){
    body.style.background = "linear-gradient(135deg,#757f9a,#d7dde8)";
  } else if(main.includes("rain")){
    body.style.background = "linear-gradient(135deg,#314755,#26a0da)";
  } else if(main.includes("clear")){
    body.style.background = "linear-gradient(135deg,#fceabb,#f8b500)";
  } else {
    body.style.background = "#1e1e2f";
  }
}

/* текущая погода */
async function getWeather(){
  const city = document.getElementById("cityInput").value;
  if(!city) return;

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  document.getElementById("cityName").innerText = data.name;
  document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
  document.getElementById("desc").innerText = data.weather[0].description;

  const main = data.weather[0].main.toLowerCase();
  document.getElementById("icon").innerText = getIcon(main);

  const isNight = data.dt > data.sys.sunset || data.dt < data.sys.sunrise;
  setBackground(main, isNight);

  getForecast(city);
}

/* прогноз 5 дней */
async function getForecast(city){
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${API_KEY}`;
  const res = await fetch(url);
  const data = await res.json();

  const forecastEl = document.getElementById("forecast");
  forecastEl.innerHTML = "";

  const days = {};

  data.list.forEach(item=>{
    const date = item.dt_txt.split(" ")[0];
    if(!days[date]){
      days[date] = item;
    }
  });

  Object.keys(days).slice(0,5).forEach(day=>{
    const d = days[day];

    const div = document.createElement("div");
    div.className = "day";
    div.innerHTML = `
      <p>${day.slice(5)}</p>
      <p>${Math.round(d.main.temp)}°</p>
      <p>${getIcon(d.weather[0].main.toLowerCase())}</p>
    `;

    forecastEl.appendChild(div);
  });
}