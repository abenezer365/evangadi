// Qeustion 1
let blue = document.getElementById("blue");
let green = document.getElementById("green");
let  purple = document.getElementById("purple");
let sunny = document.getElementById("sunny");
let nightmode = document.getElementById("nightmode");

    function blueBG() {
        document.body.style.backgroundColor = "#5ab5ff"
    }
    function greenBG() {
        document.body.style.backgroundColor = "#03c4a1"
    }
    function purpleBG() {
        document.body.style.backgroundColor = "#c300ff"
    }
    function sunnyBG() {
        document.body.style.backgroundColor = "#FFEB3B"
        document.body.style.color = "#000"
    }
    function nightmodeBG() {
        document.body.style.backgroundColor = "#000"
        document.body.style.color = "#fff"
    }
blue.addEventListener("click", blueBG);
green.addEventListener("click", greenBG);
purple.addEventListener("click", purpleBG);
sunny.addEventListener("click", sunnyBG);
nightmode.addEventListener("click", nightmodeBG);


// Qeustion 2

let form = document.getElementById("counter")
let adder = document.getElementById("plus");
let result = document.getElementById("result");
let substracter = document.getElementById("minus");

let count=0;
form.addEventListener("click", (e)=>{
    e.preventDefault();
})
adder.addEventListener("click", (e)=>{
    if(count<20){
    e.preventDefault();
    count +=1;
    result.textContent = count;
    }
})
let count2=0;
substracter.addEventListener("click", (e)=>{
    if(count>0){
    e.preventDefault();
    count -=1;
    result.textContent = count;
    }
})

// Qeustion 3

    let baseForm = document.getElementById("form");
    let userName = document.querySelector("input[name='user-name']");
    let password = document.querySelector("input[name='password']");

    baseForm.addEventListener("submit", (e)=>{
        e.preventDefault();
        let valueUserName = userName.value.trim();
        let valuePassword = password.value.trim();
        if(valuePassword === '' || valueUserName === ''){
            document.userName.style.backgroundColor = "pink";
        }
    }
)
