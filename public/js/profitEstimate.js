const button = document.querySelector("button") ; 
const body = document.querySelector("body") ;
button.addEventListener("click",()=>{
    const resultCard = document.getElementById('resultCard');
    const crop = document.querySelector("select").value;
    const cropData = {
        "Groundnut":   { yield: 450,   price: 48.05 },   // ₹/kg, yield in kg/acre approx 0
        "Mustard":     { yield: 900,   price: 66.86 },   // price from panel, yield approximate
        "Sunflower":   { yield: 380,   price: 55.00 },   // estimated yield, placeholder price
        "Soyabean":    { yield: 400,   price: 41.00 },   // ₹/kg latest for Maharashtra 1
        "Castor Seed": { yield: 2100, price: 66.98 }, // yield in kg/ha converted approx, price ₹/kg (₹6,698/100 kg) 2
        "Safflower":   { yield: 330,   price: 60.00 },   // placeholder values
        "Linseed":     { yield: 300,   price: 45.00 },   // placeholder values
        "Coconut":     { yield: 1000,  price: 50.00 }    // placeholder for perennial oilseed crop
        };
    const acres = document.getElementById("acres").value;
    const cost = document.getElementById("cost").value;
    // console.log(cost);
    const expense = document.getElementById("labCost").value;
    const revenue = parseInt(cropData[crop].yield * acres * cropData[crop].price );
    const profit = revenue - cost - expense ;
    const revenueLabel = document.getElementById("revenue") ;
    const costLabel = document.getElementById("totalCost") ;
    const profitLabel = document.getElementById("profit") ;
    profitLabel.innerText ="₹" + profit ;
    revenueLabel.innerText =  "₹"+revenue;
    costLabel.innerText ="₹"+( cost + expense) ;
    resultCard.style.display = 'block';
    resultCard.classList.add('show');
    const values = document.querySelectorAll('.result-value');
      values.forEach(v => {
        v.style.opacity = '0';
        setTimeout(() => {
          v.style.opacity = '1';
          v.style.transition = 'opacity 0.8s ease';
        }, 200);
      });

   

});