// UI selections
let inputcity = document.getElementById( "cityInput" ),
    searchbtn = document.getElementById('btn'),
    wheathericon = document.getElementById('wheather-icon'),
    temperature = document.getElementById('temp'),
    city = document.getElementById('city'),
    humidity = document.getElementById('humidity'),
    wind = document.getElementById('wind');


// API Key for OpenWeatherMap and   API Urls
let apikey = '8991e2fba49ea1dfdf0e9c459c760e8d',
   APIUrl = 'https://api.openweathermap.org/data/2.5/weather?units=metric&q=';

 async function searchcity(cityname){
    const response = await fetchData(APIUrl + `${cityname}&appid=${apikey}`);
    // const data = response.json();

    console.log(response);
    // if user try to search wrong city
    if(response.cod == 404){
        document.querySelector('.error').style.display='block';
        document.querySelector('.wheather-con').style = ' display: none';
    }else{
        temperature.innerHTML = Math.floor(response.main.temp)+'°C';
        city.innerHTML = response.name;
        wind.innerHTML = response.wind.speed + 'km/h';
        humidity.innerHTML = response.main.humidity + '%';
    
        if(response.weather[0].main == 'Clear'){
          wheathericon.src = 'images/clear.png';
        }else if(response.weather[0].main == 'Clouds'){
            wheathericon.src = 'images/clouds.png';
        }else if(response.weather[0].main == 'Drizzle'){
            wheathericon.src = 'images/drizzle.png';
        }else if(response.weather[0].main == 'Rain'){
            wheathericon.src = 'images/rain.png';
        }else if(response.weather[0].main == 'Mist'){
            wheathericon.src = 'images/mist.png';
        }
        document.querySelector('.wheather-con').style = ' display: block';
        document.querySelector('.error').style.display='none';
    }

}
// function that fetch data  from the API
function fetchData(url){
    return new Promise((resolve,reject)=>{
     fetch(url).then(res=>resolve(res.json())).catch(err=>reject(err))
    })
}
// Event
searchbtn.addEventListener('click', ()=>{
    searchcity(inputcity.value);
})

