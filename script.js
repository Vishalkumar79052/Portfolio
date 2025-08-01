
const InputBox = document.querySelector('.input-box');
const SearchBtn = document.getElementById('searchBtn');
const Weather_img = document.querySelector('.weather-image');
const Temperature = document.querySelector('.temperature');
const Rain = document.querySelector('.rain');
const Humidity = document.getElementById('humidity');
const Wind = document.getElementById('wind');
 const Notfound = document.querySelector('.location-not-found');

async function checkWeather(city){
    const API_keys = "6e47af2e234fbddea7935616a4ce4327";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_keys}`;
    const weather_Data = await fetch(url).then(response => response.json());


     if(weather_Data.cod === '404'){
         Notfound.style.display = "flex";
       console.log("error");
         return;
      }
    Temperature.innerHTML = `${Math.round(weather_Data.main.temp - 273.15)}°C`;
    Rain.innerHTML = `${weather_Data.weather[0].description }`;
    Humidity.innerHTML = `${weather_Data.main.humidity}%`;
    Wind.innerHTML = `${weather_Data.wind.speed}Km/H`;

    switch(weather_Data.weather[0].main){
        case 'Clouds':
            Weather_img.src = "Images/cloud.png";
            break;
        case 'Clear':
            Weather_img.src = "Images/sun.png";
            break;
        case 'Rain':
            Weather_img.src = "Images/rain.png";
            break;
        case 'Snow':
            Weather_img.src = "Images/snow.png";
            break;
        case 'Wind':
            Weather_img.src = "Images/v.png"; 
            break;
        default:
             Weather_img.src = "Images/404.png";
        
    }

}
searchBtn.addEventListener('click',() =>{
  checkWeather(InputBox.value);
});