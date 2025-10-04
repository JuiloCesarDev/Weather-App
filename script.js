document.querySelector("#search").addEventListener("submit", async (event) => {
  event.preventDefault();

  const cityName = document.querySelector("#cityName").value;

  if (!cityName) {
    alert("Por favor, insira o nome de uma cidade.");
    return;
  }

  const apiKey = "f50375313efde955f92e005f49683931";
  const apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(
    cityName
  )}&appid=${apiKey}&units=metric&lang=pt_br`;

  try {
    const results = await fetch(apiUrl);
    const json = await results.json();

    if (json.cod === "404") {
      const erroPesquisa = document.querySelector("#erroPesquisa");
      erroPesquisa.textContent = "Cidade não encontrada!";
      erroPesquisa.style.color = "oklch(70.4% 0.191 22.216)";
      return;
    } else if (json.cod === 200) {
      const erroPesquisa = document.querySelector("#erroPesquisa");
      erroPesquisa.textContent = "";
      showInfo({
        city: json.name,
        country: json.sys.country,
        temp: json.main.temp,
        tempMax: json.main.temp_max,
        tempMin: json.main.temp_min,
        description: json.weather[0].description,
        tempIcon: json.weather[0].icon,
        windSpeed: json.wind.speed,
        humidity: json.main.humidity,
      });
    }

    console.log(json);
  } catch (error) {
    console.error("Erro ao buscar dados da API:", error);
  }
});

//Exibir informações na tela
function showInfo(json) {
  document.querySelector("#title").innerHTML = `${json.city}, ${json.country}`;
  document.querySelector("#tempValue").innerHTML = `${json.temp
    .toFixed(1)
    .toString()
    .replace(".", ",")} <sup>C°</sup>`;
  document.querySelector("#tempDescription").innerHTML = `${json.description}`;
  document
    .querySelector("#tempIcon")
    .setAttribute(
      "src",
      ` https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`
    );
  document.querySelector("#tempMax").innerHTML = `${json.tempMax
    .toFixed(1)
    .toString()
    .replace(".", ",")} <sup>C°</sup>`;
  document.querySelector("#tempMin").innerHTML = `${json.tempMin
    .toFixed(1)
    .toString()
    .replace(".", ",")} <sup>C°</sup>`;
  document.querySelector("#humidity").innerHTML = `${json.humidity}%`;
  document.querySelector("#wind").innerHTML = `${json.windSpeed.toFixed(
    1
  )}km/h`;
}
