
const check = async (city,state)=>{
    const key = "0b2716e9afa0c523517fa4e3d6b194a2";
    const {lat ,lon} = await getLatLon(city,state);
    
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${key}`;
    const res = await fetch(url) ;
    const data = await res.json();
    console.log(data) ;
    return data;

}

async function getLatLon(city, state) {
  const url = `https://nominatim.openstreetmap.org/search?city=${encodeURIComponent(city)}&state=${encodeURIComponent(state)}&country=India&format=json`;
  
  const response = await fetch(url, {
    headers: {
      "User-Agent": "CropShiftMitigationApp/1.0" // required by Nominatim
    }
  });
  
  const data = await response.json();
  if (data.length > 0) {
    const { lat, lon } = data[0];
    return { lat, lon };
  } else {
    throw new Error("Location not found");
  }
}

// Example usage:

function generateWeatherAdvisory(apiData) {
  const temp = Math.round(apiData.main.temp - 273.15); // Convert K → °C
  const humidity = apiData.main.humidity;
  const wind = apiData.wind.speed;
  const condition = apiData.weather[0].main; // e.g., "Rain", "Mist", "Clear"
  const rain = apiData.rain?.["1h"] || apiData.rain?.["3h"] || 0; // mm

  const advice = [];

  // Rain-based advice
  if (condition === "Rain" || rain > 10) {
    if (rain > 50) {
      advice.push("Heavy rainfall expected — delay sowing or harvesting to prevent crop loss.");
    } else if (rain > 20) {
      advice.push("Moderate rain — ensure good drainage in fields.");
    } else {
      advice.push("Light rain — suitable for germination but avoid spraying chemicals.");
    }
  } else if (condition === "Clear" || rain < 1) {
    advice.push("Dry conditions — plan irrigation within 2 days.");
  }

  // Temperature-based
  if (temp > 35) {
    advice.push("High temperature — apply mulching or schedule irrigation to prevent wilting.");
  } else if (temp < 20) {
    advice.push("Low temperature — favorable for mustard sowing.");
  }

  // Humidity + Rain combo
  if (humidity > 80 && (rain > 5 || condition === "Rain")) {
    advice.push("High humidity and rainfall — monitor for fungal diseases (e.g., rust, leaf spot).");
  }

  // Wind
  if (wind > 10) {
    advice.push("Strong winds — avoid pesticide spraying today.");
  }

  if (advice.length === 0) {
    advice.push("Weather conditions are normal — continue regular field activities.");
  }

  return advice;
}

// Example usage
const button = document.getElementById("getWeatherBtn");
button.addEventListener("click",async ()=>{
    const state = document.getElementById("state").value ;
    const city = document.getElementById("district").value ;
    const weatherData = await check(city,state) ;
    const advice = generateWeatherAdvisory(weatherData) ;
    console.log(advice) ;
    const weatherCard = document.getElementById("weatherResult");
    const adviceList = document.getElementById("adviceList");
    adviceList.innerHTML="";
    document.getElementById("temp").textContent = weatherData.main.temp;
    document.getElementById("humidity").textContent = weatherData.main.humidity;
    document.getElementById("wind").textContent = weatherData.wind.speed;
    for(let item of advice){
        const li = document.createElement("li") ;
        li.innerText = item ;
        adviceList.appendChild(li) ;

    }



    weatherCard.style.display = "block";


});

