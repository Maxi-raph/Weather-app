const apikey = '069ae01f7f8a77b2db2e1fea01356b1f'
const searchbtn = document.querySelector('.searchbtn')
const city = document.querySelector('.city-input')
const weatherinfo = document.querySelector('.weather-info')
const temp = document.querySelector('.temp')
const description = document.querySelector('.description')
const humidity = document.querySelector('.humid')
const windspeed = document.querySelector('.windspeed')
const icon = document.querySelector('.weather-icon')

city.placeholder = 'enter city here....'
city.addEventListener('input', ()=>{
  if (city.value == '') {
  temp.textContent = ''
  description.textContent = ''
  humidity.textContent = ''
  windspeed.textContent = ''
  icon.src = ''
  weatherinfo.style.display = 'none'
}
  
})

searchbtn.addEventListener("click", () => {
  
  if (city.value.trim() != '') {
    const geourl = `https://api.openweathermap.org/data/2.5/forecast?q=${encodeURIComponent(city.value)}&appid=${apikey}&units=metric`
    
     const weatherurl = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.value)}&appid=${apikey}&units=metric`;
     
  fetch(geourl)
   .then(res => {
   if (!res.ok) {
     throw new Error(`HTTP error! Status: ${res.status}`);
   }
   return res.json();
 })
  .then(geodata => {
    if (Number(geodata.cod) !== 200) {
  throw new Error(geodata.message || "City not found!");
}
const iconCode = geodata.list[0].weather[0].icon;
const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
 icon.src = iconUrl
 description.textContent = `description: ${geodata.list[0].weather[0].description}`
    return fetch(weatherurl)
  })
   
 .then(res => {
   if (!res.ok) {
     throw new Error(`HTTP error! Status: ${res.status}`);
   }
   return res.json();
 })
  .then(weatherdata => {
    console.log(weatherdata)
    if (Number(weatherdata.cod) !== 200) {
  throw new Error(weatherdata.message || "City not found!");
}
  weatherinfo.style.display = 'block'
   temp.textContent = ` ${weatherdata.main.temp}C`;
 humidity.textContent = `humidity: ${weatherdata.main.humidity}`;
 windspeed.textContent = `wind: ${weatherdata.wind.speed}`;
})
   .catch(error => {
    console.error(error.message)
  })
  
  }
})