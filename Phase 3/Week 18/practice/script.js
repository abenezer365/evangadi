// // Using Vanilla JS
// function Car(name,year) {
//     this.name = name,
//     this.year = year
//     this.sound = function(){
//         return "Good";
//     }
// }

// let firstCar = new Car("Lambourghini", 2022)
// console.log(firstCar.sound()); 

class Car {
    constructor(name, year) {
        this.name = name,
        this.year = year
    }
    sound(){
        return `This car is kinda Genius hahaha ${this.name}`
    }
}

class Person extends Car { 
    constructor(name, group,carName, year) { 
        super(carName,year)
        this.name =name; 
        this.group = group;
    }}

let studentOne = new Person("Challa", 6,"Lambourghini", 2023);
console.log(studentOne.sound());