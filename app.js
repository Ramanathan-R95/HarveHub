const express = require("express") ;
const app = express();
const path = require("path");
require("dotenv").config();

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));

app.get("/home",(req,res)=>{
    res.render("Home.ejs");
})
app.get("/",(req,res)=>{
    res.render("root.ejs");
})
app.get("/home/marketprice",(req,res)=>{
    res.render("marketPrice.ejs");
})
app.post("/home/marketprice",async (req,res)=>{
    // console.log(req.body);
    const {state,district} = req.body ;
    // const data= await fetchLatestMarketData(state,district);
    // console.log(d);
    // console.log(state);
    // console.log("req recieved");


    res.render("displayPriceNew.ejs",{state,district});
    
})
app.get("/home/profitEstimation",(req,res)=>{
     const oilseedsInIndia = [
    "Groundnut",
    "Mustard",
    "Sunflower",
    "Soyabean",
    "Castor Seed",
    "Safflower",
    "Linseed",
    "Coconut"];
    
    res.render("profit.ejs",{oilseedsInIndia});
});

app.get("/home/weather",(req,res)=>{
    res.render("weather.ejs"); 
});



app.get("/home/cropGuide",(req,res)=>{
    res.render("cropGuide.ejs");
})

app.post("/home/cropGuide",async (req,res)=>{
    const {state,district} = req.body ;
    let weatherDat = {} ;

    const getWeather = async (city,state)=>{
    // const key = "0b2716e9afa0c523517fa4e3d6b194a2" ;
    const key = process.env.wkey ;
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
    const getResults =async  (city , state)=>{
        const weatherData = await getWeather(city,state);
        weatherDat = weatherData ;
        

    // ---- Convert Kelvin to Celsius ----
        const temperatureC = weatherData.main.temp - 273.15;
        const humidity = weatherData.main.humidity;

        // ---- Approximate rainfall (can replace with rainfall API later) ----
        const approximateRainfall = 800; // mm/year (example coastal region)

        // ---- Dataset for all major oilseeds ----
        const oilseeds = [
        {
            name: "🥜Groundnut",
            tempRange: [25, 35],
            rainfallRange: [500, 1000],
            humidityRange: [50, 80],
            soil: ["sandy loam", "well-drained"],
        },
        {
            name: "Mustard",
            tempRange: [10, 25],
            rainfallRange: [300, 450],
            humidityRange: [40, 70],
            soil: ["loam", "sandy loam"],
        },
        {
            name: "Sunflower",
            tempRange: [20, 30],
            rainfallRange: [500, 800],
            humidityRange: [40, 80],
            soil: ["black", "loam"],
        },
        {
            name: "Soyabean",
            tempRange: [20, 30],
            rainfallRange: [600, 1000],
            humidityRange: [50, 85],
            soil: ["black", "loam", "clay loam"],
        },
        {
            name: "Castor Seed",
            tempRange: [20, 30],
            rainfallRange: [400, 750],
            humidityRange: [40, 70],
            soil: ["well-drained", "sandy loam"],
        },
        {
            name: "Safflower",
            tempRange: [15, 25],
            rainfallRange: [400, 600],
            humidityRange: [40, 70],
            soil: ["loam", "clay loam"],
        },
        {
            name: "Linseed",
            tempRange: [15, 25],
            rainfallRange: [500, 800],
            humidityRange: [40, 75],
            soil: ["loam", "clay loam"],
        },
        {
            name: "Coconut",
            tempRange: [20, 32],
            rainfallRange: [1000, 2500],
            humidityRange: [70, 90],
            soil: ["coastal sandy", "laterite", "well-drained"],
        },
        ];


    function recommendOilseeds(temp, humidity, rainfall) {
    const matched = oilseeds.filter(seed =>
        temp >= seed.tempRange[0] &&
        temp <= seed.tempRange[1] &&
        rainfall >= seed.rainfallRange[0] &&
        rainfall <= seed.rainfallRange[1] &&
        humidity >= seed.humidityRange[0] &&
        humidity <= seed.humidityRange[1]
    );


    return matched.length > 0 ? matched :[{ name: "No ideal match found for current weather." }];

            
    }
    return recommendOilseeds(temperatureC, humidity, approximateRainfall);
    }
    const choices = await getResults(district,state);
    console.log(choices) ;
    console.log("We...");
    console.log(weatherDat );

    res.render("displayCrops.ejs",{choices,weatherDat,state,district}) ;



})

app.get("/home/schemes",(req,res)=>{
    const schemes = [
  {
    "scheme_name": "National Mission on Edible Oils – Oilseeds (NMEO-OS)",
    "description": "Centrally sponsored mission to enhance oilseed production, processing infrastructure and reduce import dependence.",
    "url": "https://nmeo.dac.gov.in/nmeodoc/NMEO-OSGUIEDELINES1.pdf"
  },
  {
    "scheme_name": "National Mission on Oilseeds & Oil Palm (NMOOP)",
    "description": "Mission for oilseeds and oil palm development including breeder seed production, parent lines and seed hubs.",
    "url": "https://agriwelfare.gov.in/Documents/NMOOP20114.pdf"
  },
  {
    "scheme_name": "Integrated Scheme on Oilseeds, Pulses, Oil Palm and Maize (ISOPOM)",
    "description": "Scheme for promoting oilseeds, pulses, oil palm and maize (historical) and supporting oilseeds cultivation.",
    "url": "https://oilseeds.dac.gov.in/doddocuments/NodalcropsHistory.pdf"
  }
];
    res.render("scheme.ejs",{schemes}) ;
});

app.get("/home/about",(req,res)=>{
    res.render("about.ejs") ;
})


const PORT = process.env.PORT || 3000 ;

app.listen(PORT,()=>{
    console.log("Server Initiated");
})