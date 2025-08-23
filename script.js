
const countries = document.querySelectorAll(".contries");
const btnsubmit = document.getElementById("submit");
const btnsofia = document.getElementById("sofia-switch");
const cont = document.querySelector(".container");
const nav = document.querySelector(".navbar");
const box_countries = document.querySelectorAll(".contries"); 
const btndark = document.getElementById("dark-switch");
const result = document.getElementById("results");
const searchInput = document.getElementById("search");
const countrysList = [];


fetch("https://restcountries.com/v3.1/all?fields=name")
.then(response => response.json())
.then(data => {
    data.forEach(paises=>{
        countrysList.push(paises.name.common);
    });
    console.log(countrysList);
});

searchInput.addEventListener("input",()=>{
    const query = searchInput.value.toLowerCase();
    result.innerHTML = "";
    
    if(query){
        const filt = countrysList.filter(item => item.toLowerCase().includes(query)).slice(0, 5);
        

        filt.forEach(item=>{
            const div = document.createElement("div");
            div.classList.add("result-item");
            div.textContent = item;
            div.onclick = ()=> {
                searchInput.value = item;
                result.innerHTML = "";
            };
            result.appendChild(div);
        });
    }
});



btndark.addEventListener("click", function(){ 
    document.body.style.backgroundColor = " hsl(207, 26%, 17%)";
    cont.style.backgroundColor = "hsl(207, 26%, 17%)";
    nav.style.backgroundColor = "hsl(209, 23%, 22%)";
    nav.style.color = "#ffffff";
    box_countries.forEach(change =>{
        change.style.backgroundColor =  "hsl(209, 23%, 22%)";
        change.style.color = "#ffffff";
    })
});

countries.forEach(country =>{

    const name = country.dataset.name;
    const img = country.querySelector(".photo");
    const pop = country.querySelector(".population");
    const titlename = country.querySelector(".name");
    const region = country.querySelector(".Region");
    const Capital = country.querySelector(".Capital");

    
    
    fetch(`https://restcountries.com/v3.1/name/${name}`)
     .then(response => response.json())
     .then(data =>{
        const countryData = data[0];
        const PopFormat = countryData.population.toLocaleString("en-US");
        titlename.textContent = countryData.name.common;
        img.src = countryData.flags.png;
        pop.textContent = `Population: ${PopFormat}`;
        region.textContent = `Region: ${countryData.region}`;
        Capital.textContent = `Capital: ${countryData.capital}`;
     });
});

function initSearchbar() {
    const searchInput = document.getElementById("search");
    const result = document.getElementById("results");
    const btnsubmit = document.getElementById("submit");
    const erroMessage = document.querySelector(".Erro-Message");
            
    erroMessage.innerHTML = "";
    

    searchInput.addEventListener("input", () => {
        const query = searchInput.value.toLowerCase();
        result.innerHTML = "";
        
        if(query){
            const filt = countrysList.filter(item => item.toLowerCase().includes(query)).slice(0, 5);
            
    
            filt.forEach(item=>{
                const div = document.createElement("div");
                div.classList.add("result-item");
                div.textContent = item;
                div.onclick = ()=> {
                    searchInput.value = item;
                    result.innerHTML = "";
                };
                result.appendChild(div);
            });
        }
    });

    btnsubmit.addEventListener("click", function(){

        if(countrysList.includes(searchInput.value)){
            console.log("chegou");
            fetch(`https://restcountries.com/v3.1/name/${searchInput.value}`)
            .then(response => response.json())
            .then(data =>{
                const country = data[0];
    
                const mainBox = document.querySelector(".main-box");
                const OriginalContent = mainBox.innerHTML;
                const PopFormat = country.population.toLocaleString("en-US");
                const name = country.name.common;
                const oficialName = country.name.official;
                const flag = country.flags.png;
                const region = country.region;
                const capital = country.capital[0];
                const officialLanguage = Object.values(country.languages).join(", ");
                const timezone = country.timezones;
                const Money = Object.values(country.currencies)[0].name;
                const altSpeling1 =  UndefinedChecker(country.altSpellings[0]);
                const altSpeling2 =  UndefinedChecker(country.altSpellings[1]);
                const altSpeling3 =  UndefinedChecker(country.altSpellings[2]);
    
                mainBox.innerHTML = `
                <button id="back" class="button-back"><- Back</button>
                <div class="box-inside-main-box">
                  <div class="flag-main-box"><img src="${flag}" alt="countr Flag"></div>
                  <div class="main-information">
                   <div class="box-info">
                    <h3><strong>${name}</strong></h3>
                    <p>Official Name: ${oficialName}</p>
                    <p>Region: ${region}</p>
                    <p>Capital: ${capital}</p>
                   </div>
                   <div class="box-info"> 
                    <p>&nbsp</p>
                    <p>Timezone: ${timezone}</p>
                    <p>Population: ${PopFormat}</p>
                    <p>Language: ${officialLanguage}</p>
                    <p>Currencies: ${Money}</p>
                   </div>
                   <div class="another-names">
                     
                     <h3><strong>Other Names</strong></h3>
                     <p>${altSpeling1}</p>
                     <p>${altSpeling2}</p>
                     <p>${altSpeling3}</p>
                   </div> 
                     
                  </div>
                </div>
                `;
                
                
                const btnBack = document.querySelector(".button-back");
                btnBack.addEventListener("click", function(){
                    mainBox.innerHTML = `${OriginalContent}`;
                    const searchInput = document.getElementById("search");
                    
                    initSearchbar();
                  
    
                });
            });
        }else{
            const erroMessage = document.querySelector(".Erro-Message");
    
            erroMessage.innerHTML = `
            <p>❌ Digit A Valid Country!</p>
            `
        };
    });
} 





btnsubmit.addEventListener("click", function(){

    if(countrysList.includes(searchInput.value)){
        fetch(`https://restcountries.com/v3.1/name/${searchInput.value}`)
        .then(response => response.json())
        .then(data =>{
            const country = data[0];

            const mainBox = document.querySelector(".main-box");
            const OriginalContent = mainBox.innerHTML;
            const PopFormat = country.population.toLocaleString("en-US");
            const name = country.name.common;
            const oficialName = country.name.official;
            const flag = country.flags.png;
            const region = country.region;
            const capital = country.capital[0];
            const officialLanguage = Object.values(country.languages).join(", ");
            const timezone = country.timezones;
            const Money = Object.values(country.currencies)[0].name;
            const altSpeling1 =  UndefinedChecker(country.altSpellings[0]);
            const altSpeling2 =  UndefinedChecker(country.altSpellings[1]);
            const altSpeling3 =  UndefinedChecker(country.altSpellings[2]);
            
            mainBox.innerHTML = `
            <button id="back" class="button-back"><- Back</button>
            <div class="box-inside-main-box">
              <div class="flag-main-box"><img src="${flag}" alt="countr Flag"></div>
              <div class="main-information">
               <div class="box-info">
                <h3><strong>${name}</strong></h3>
                <p>Official Name: ${oficialName}</p>
                <p>Region: ${region}</p>
                <p>Capital: ${capital}</p>
               </div>
               <div class="box-info"> 
                <p>&nbsp</p>
                <p>Timezone: ${timezone}</p>
                <p>Population: ${PopFormat}</p>
                <p>Language: ${officialLanguage}</p>
                <p>Currencies: ${Money}</p>
               </div>
               <div class="another-names">
                 
                 <h3><strong>Other Names</strong></h3>
                 <p>${altSpeling1}</p>
                 <p>${altSpeling2}</p>
                 <p>${altSpeling3}</p>
               </div> 
                 
              </div>
            </div>
            `;
            const btnBack = document.querySelector(".button-back");
            btnBack.addEventListener("click", function(){
                mainBox.innerHTML = `${OriginalContent}`;
                const searchInput = document.getElementById("search");
                
                initSearchbar();
              

            });
        });
    }else{
        const erroMessage = document.querySelector(".Erro-Message");

        erroMessage.innerHTML = `
        <p>❌ Digit A Valid Country!</p>
        `
    };
});

function UndefinedChecker(country){
    if(typeof(country) === "undefined"){
        return "&nbsp;";
    }else{
        return country;
    }
}