console.log("My first module");

function myMultiplier(x) {
    return x*2;
}
// let multiplied = myMultiplier(4);

// console.log(multiplied);
module.exports = {myMultiplier}