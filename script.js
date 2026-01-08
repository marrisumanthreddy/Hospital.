let bmiForm =document.querySelector(".bmi-form");
bmiForm.addEventListener("submit", function (e) {
e.preventDefault();
const form =e.target;

const name = form.querySelector("#name").value;
const weight = +form.querySelector("#weight").value;
const height = +form.querySelector("#height").value;

let heightInMeters= height / 100;
let bmi = +(weight/heightInMeters**2).toFixed(2);
console.log("bmi",bmi);

let result;
if(bmi < 18.5){
    console.log("Thin");
    result="Thin";
} else if(bmi > 25){
    console.log("Fat")
    result = "Fat";
}else{
    console.log("Normal");
    result ="Normal";
}

form.querySelector("#result").textContent =`${name}, You are ${result}`;
  })
   
//below code is reset the form 
document.querySelector("#Reset").addEventListener("click",function (e) {
    bmiForm.reset();
    document.querySelector("#result").textContent= ``;

})
