// const BASE_URL = "https://api.exchangerate-api.com/v4/latest"

const dropdowns = document.querySelectorAll(".dropdown select");
let btn = document.querySelector("form button");

let fromCurr = document.querySelector(".from select");
let toCurr = document.querySelector(".to select");

let msg = document.querySelector(".msg");

 for(select of dropdowns){
        for(currCode in countryList){
            let newOption = document.createElement("option");
            newOption.innerText = currCode;
            newOption.value = currCode;
            select.append(newOption);

        }

        select.addEventListener("change",(evt)=>{
            updateFlag(evt.target);
        });
 }

 const updateFlag = (element)=>{
    let currCode  = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;

 };

 btn.addEventListener("click",async(evt)=>{
    evt.preventDefault();
    let amount = document.querySelector(".amount input");
    let amtval = amount.value;
    if(amtval=="" || amtval < 1){
        amtval = 1;
        amtval.value = "1";
    }

        // console.log(fromCurr.value,toCurr.value);
    
        const URL = `https://api.exchangerate-api.com/v4/latest/${fromCurr.value.toLowerCase()}`;
        let response = await fetch(URL);
        let data = await response.json();
        let Rate = data.rates[toCurr.value];

        let finalAmount = amtval * Rate;

        msg.innerText = `${amtval} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;

        
 });