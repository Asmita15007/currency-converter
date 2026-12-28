// let Data = "secret information";
// class User {
//     constructor(name,email){
//         this.name = name;
//         this.email = email;
//     }
//     viewData(){
//         console.log("website data",Data);
//     }
// }
// class Admin extends user{
//     constructor(name,email){
//         super(name,email);
//     }
//     editData(){
//         Data = "some new data";
//     }
// }
// let student1 = new User("Asmita","asmita007@gmail.com");
// let student2 = new User("Sounili","shraddha20987@gmail.com");
// let admin1 = new Admin("diya","diya2@gmail.com");
// function getData(dataId,getNextData) {
//     setTimeout(() => {
//         console.log("data", dataId);
//         if(getNextData){
//         getNextData();
//         }
//     }, 2000);
// }
// getData(1, () => {
//     getData(2)
// });
// let promise = new Promise((resolve,reject) => {
//     console.log("I am a promise");
//     reject("123success")
// });
// function api() {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("weather data");
//             resolve(200);
//         },2000);
//     });
// }
// async function getWeatherData() {
//     await api();
//}
// function getData(dataId) {
//     return new Promise((resolve,reject) => {
//         setTimeout(() => {
//             console.log("data ",dataId);
//             resolve("success");
//         },2000);
//     });
// }
// async function getAllData() {
//     console.log("getting data1.....");
//     await getData(1);
//     console.log("getting data2.....");
//     await getData(2);
//     console.log("getting data3.....");
//     await getData(3);
//     console.log("getting data4.....");
//     await getData(4);
// }
//......
// const URL = "https://api.artic.edu/api/v1/artworks";
// const factpara = document.querySelector("#para");
// const btn = document.querySelector("#button1");
// const getFacts = async () => {
//     console.log("getting data.....");
//     let response = await fetch(URL);
//     console.log(response);
//     let data = await response.json();
//     // console.log(data.data[0].title);
//     factpara.innerText = data.data[1].title;
// };
// btn.addEventListener("click",getFacts);

//exchange rate
const BASE_URL = "https://2024-03-06.currency-api.pages.dev/v1/currencies";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector(" form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

 for (let select of dropdowns){
    for (currCode in countryList) {
      let newOption = document.createElement("option");
      newOption.innerText = currCode;
      newOption.value = currCode;
      if (select.name === "from" && currCode ==="USD") {
        newOption.selected = "selected";
      } else if (select.name === "to" && currCode ==="INR") {
        newOption.selected = "selected";
      }
      select.append(newOption);
    }
    select.addEventListener("change", (evt) => {
        updateFlag(evt.target);
    });
 }
const updateFlag = (element) => {
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};


const updateExchangeRate = async () => {
    let amount = document.querySelector(".amount input");
    let amtVal = amount.value;
    if(amtVal === "" || amtVal < 1) {
        amtVal = 1;
        amount.value = "1";
     }
    const URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()];
    console.log(rate);
    console.log(amount);
    let finalAmount = amtVal * rate;
    msg.innerText = `${amtVal} ${fromCurr.value} = ${finalAmount} ${toCurr.value}`;
};

btn.addEventListener("load", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
});

window.addEventListener("load", (evt) => {
    updateExchangeRate();
});
