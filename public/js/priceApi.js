

const prices = [
  {
    "Commodity": "Groundnut",
    "State": "Gujarat",
    "District": "Junagadh",
    "Market": "Junagadh Mandi",
    "Min_Price": 5800,
    "Max_Price": 6200,
    "Modal_Price": 6000
  },
  {
    "Commodity": "Soybean",
    "State": "Madhya Pradesh",
    "District": "Indore",
    "Market": "Indore Mandi",
    "Min_Price": 4700,
    "Max_Price": 5200,
    "Modal_Price": 4950
  },
  {
    "Commodity": "Sunflower",
    "State": "Karnataka",
    "District": "Bellary",
    "Market": "Bellary Mandi",
    "Min_Price": 5200,
    "Max_Price": 5600,
    "Modal_Price": 5400
  },
  {
    "Commodity": "Sesame (Til)",
    "State": "Tamil Nadu",
    "District": "Villupuram",
    "Market": "Villupuram Mandi",
    "Min_Price": 9000,
    "Max_Price": 9600,
    "Modal_Price": 9300
  },
  {
    "Commodity": "Mustard",
    "State": "Rajasthan",
    "District": "Alwar",
    "Market": "Alwar Mandi",
    "Min_Price": 5800,
    "Max_Price": 6200,
    "Modal_Price": 6000
  },
  {
    "Commodity": "Castor Seed",
    "State": "Gujarat",
    "District": "Banaskantha",
    "Market": "Palanpur Mandi",
    "Min_Price": 5400,
    "Max_Price": 5800,
    "Modal_Price": 5600
  },
  {
    "Commodity": "Niger Seed",
    "State": "Odisha",
    "District": "Kandhamal",
    "Market": "Phulbani Mandi",
    "Min_Price": 7500,
    "Max_Price": 8000,
    "Modal_Price": 7700
  },
  {
    "Commodity": "Linseed",
    "State": "Uttar Pradesh",
    "District": "Lucknow",
    "Market": "Lucknow Mandi",
    "Min_Price": 6200,
    "Max_Price": 6600,
    "Modal_Price": 6400
  },
  {
    "Commodity": "Safflower",
    "State": "Maharashtra",
    "District": "Solapur",
    "Market": "Solapur Mandi",
    "Min_Price": 5300,
    "Max_Price": 5700,
    "Modal_Price": 5500
  },
  {
    "Commodity": "Coconut",
    "State": "Kerala",
    "District": "Thrissur",
    "Market": "Thrissur Mandi",
    "Min_Price": 9000,
    "Max_Price": 9500,
    "Modal_Price": 9250
  }
]

const loadData  = async function(){
    console.log("Inside load...");
    
    const oilseedsInIndia = [
  "Groundnut",
  "Mustard",
  "Sunflower",
  "Soyabean",
  "Castor Seed",
  "Safflower",
  "Linseed",
  "Coconut"
  
  
  
];
    const ulParent = document.querySelector("ul") ;
    console.log(ulParent);
    const h1 = document.querySelector("h1");
    const h2 = document.querySelector("h2");
    const state = h1.innerText ;
    const district = h2.innerText ;
    console.log(state);
    for(let commodity of prices){
        const latestRecords = commodity;
        console.log(latestRecords);
        const sec = document.createElement("section");
        const p1 = document.createElement("p");
        const p2 = document.createElement("p");
        p1.innerText=latestRecords.Commodity ;
        p1.classList.add("commodity-name");

        p2.innerText = "Price for 100kg" ;
        p2.classList.add("card-content");
        const li1 = document.createElement("li");
        li1.innerText = `Max: ₹${latestRecords.Max_Price}`;
        const li2 = document.createElement("li");
        li2.innerText = `Min: ₹${latestRecords.Min_Price}`;
        const li3= document.createElement("li");
        li3.innerText = `Modal: ₹${latestRecords.Modal_Price}`;
        const p3 = document.createElement("p");
        p3.innerText=`Price per kg : ${latestRecords.Modal_Price / 100}`;
        p3.classList.add("price-kg");
        const ul = document.createElement("ul");

        ul.appendChild(li1);
        ul.appendChild(li2) ;
        ul.appendChild(li3) ;
        sec.appendChild(p1);
        sec.appendChild(p2);
        sec.appendChild(ul);
        sec.appendChild(p3);
        const li = document.createElement("li");
        li.classList.add("card-container");
        li.appendChild(sec);
        ulParent.appendChild(li);


        

        console.log(latestRecords);
   




    }
}
loadData();
