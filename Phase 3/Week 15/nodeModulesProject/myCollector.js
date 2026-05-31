// Core module (Built-in)
const fs = require('fs');
// Custom module (created by me)
const myFirst = require('./customModule/myFirst');
const mySecond = require('./customModule/mySecond');
// Contributed module (created by professionals)


// for myFirst module

let firstValue = myFirst.myMultiplier(14);
// console.log(firstValue);

let data = `The value of 14 when passed through the myMultiplier(from myFirst module) function is ${firstValue}`
fs.writeFile('result.txt',data , (err)=>{
    if(err){ console.log("Error occured when creating a file")}
    console.log('File created and data written!(for myFirst scenerio)');
})


// for mySecond module

let secondValue = mySecond.myMultiplier(14);
// console.log(secondValue);

let newData = `\nThe value of 14 when passed through the myMultiplier(from mySecond module) function is ${secondValue}`
fs.appendFile('result.txt',newData , (err)=>{
    if(err){ console.log("Error occured when creating a file")}
    console.log('File created and data written! (for mySecond scenerio too)');
})