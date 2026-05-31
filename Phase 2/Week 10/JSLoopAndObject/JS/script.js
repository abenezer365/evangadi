// ************************
// // Questions on decision loops

// checking for succesful connection b/n HTML and JS
// alert("JS connected succesfully")
// console.log("JS connected succesfully");

// Question 1
                // Write a function that prints the first 10 integers on the console starting from the number 1 using
                // the JavaScript for loop.
        // Psedo code
                // create a function named firstTen with no parametre 
                // prints number from 1 to 10 when invoked
                    // i.e we use console.log()
                    // and we use for loop
        // Code
                function firstTen() {
                    for(let i = 1; i <= 10; i++){
                         console.log(i);
                    }
                }

        // debugging
                // console.log(firstTen());
                
// Question 2
                // Write a function that takes a single number as an argument and prints the next 5 numbers in the
                // console. Note: each output should be displayed on a new line.
                // ○ Test case: If you give 7 to the function, output should look like this:
                        // 8
                        // 9
                        // 10
                        // 11
                        // 12
        // Psedo code
                // declare a function named nextFive with one argument
                //  using for loop increment the value by 1 for five times and print the next five consecutive numbers
                // call the function

        // Code
                function nextFive(num) {
                    for(let i = parseInt(num)+1; i <= parseInt(num) + 5; i++){
                        console.log(i);
                    }
                }
        // Debugging
                // nextFive(1);
                // nextFive("8");

// Question 3
                // Write a function that takes a single number and prints the sum of the next 10 numbers after the given number.
                // Test case: If you give 7 to the function, output should be: 125 - because (8 + 9 + 10+
                // 11+ 12+ 13+ 14+ 15+ 16+ 17 = 125)
        // Psedo
                // create a function named nextTenSum that takes one parameter as number
                // loops for 10 consecutive numbers and add them
                // return the value when invoked
        // Code
                function nextTenSum(parameter) {
                    let totalSum=0;
                    for(let i=parseInt(parameter)+1; i <= parseInt(parameter)+10; i++){
                        totalSum = totalSum + i;
                    }
                    return totalSum;
                }
        // Debugging
            //    console.log(nextTenSum(7));
            //    console.log(nextTenSum("7"));
            //    console.log(nextTenSum("Abel"));
// Question 4
            // Write a function that takes an array as an argument and prints every element of the array on the console.
            // Test case: given the array a = [1, "Hello", 8, 44], output should look like this:
                    // 1
                    // Hello
                    // 8
                    // 44
            //Psedo Code
                    // create a function named arrayShowcase with one parameter array
                    // prints all the value of the array on the console
                    // i.e we use for loop and Array mSethod index[]
                    // finally invoke the function and see weather the function is right
            // code
                    function arrayShowcase(parameter) {
                        for(let i=0; i < parameter.length ; i++){
                        console.log(parameter[i])
                        }
                    }
            // Debugging
                    // arrayShowcase([1,"2", "Abel"]);
// Question 5
            // Write a function that takes an array as an argument and prints the total number of elements
            // found in the array. Hint: use a property of the Array object to solve this question.
                    //  Test case 1: Given the array a = [1, "Hello", 8, 44], output should be: 4
                    //  Test case 2: Given the array a = ["world", 13], output should be: 2
            //Psedo code
                // create a function named arrayCounter with one parameter 
                // counting through the array print the total number of the array
                // finaly invoke the function and debugg the code
            // code
                function arrayCounter(parameter) {
                    return parameter.length;
                }        
            // Debugging
                // console.log(arrayCounter([1,"2","Abel", true]));
                // console.log(arrayCounter("Abenezer"));
// Question 6
            // ● Write a function that takes an array of numbers as a parameter and logs in the console the sum of all the numbers in the array.
                // ○ Test case 1: If you give this array, [5, 6, 99, 8, 76, 4, 68, 44], to the function, output should be: 310 because 5 + 6 + 99 + 8 + 76 + 4 + 68 + 44
                // ○ Test case 2: If you give this array, [3, 0], to the function, output should be: 3 because 3 + 0
            // Psedo code
                // create a function named arrayAdder with one parameter (array)
                // loop through the array and add the the values on the array
                // call the function and debugg the code
            // Code
                function arrayAdder(parameter) {
                    let sum= 0;
                    for(let i= 0; i < parameter.length; i++){
                        sum = sum + parameter[i];
                    }
                    console.log(sum);
                }
            // Debugging
                // arrayAdder([2,1,3,4,5])
// Question 7 
                // ● Write a function that takes an array of all numbers as a parameter, subtracts the total sum of all odd numbers of the array from the total sum of all even numbers and logs the result in the
                // console.
                    // ○ Test case: If you give these array, [5, 6, 99, 8, 76, 4, 68, 44], to the function, output should be: 102
                // ■ Sum of odd numbers: 5 + 99 = 104
                // ■ Sum of even numbers: 6 + 8 + 76 + 4 + 68 + 44 = 206
                // ■ Difference between total even and total odd numbers: 206 - 104 = 102
        // Psedo code
                // create a function named evenMinusOdd which input one parameter as an argument
                // loop though the array and get even and store it on variable even
                // loop though the array and get odd and store it on variable odd
                // substract odd from even and log the result on the console
        // Code
                function evenMinusOdd(parameter) {
                    let even= 0;
                    let odd=0;
                    for(let i = 0; i < parameter.length; i++){
                        if(parameter[i]%2 == 0){
                            even += parameter[i]
                        }
                        else{
                            odd += parameter[i]
                        }
                    }
                    return even - odd;
                }
        // Debugging
        // let arr= [5, 6, 99, 8, 76, 4, 68, 44]
        // console.log(evenMinusOdd(arr)); //102
// Question 8
        // ● Write a function that takes an array as a parameter and logs in the console the elements that have
        // even indexes only. Notice: this question is not asking you to log elements with even value, but
        // elements that are located on even indexes)
            // ○ Test case 1: If you give this array to the function [5, 6, 99, 8, 76, 4, 68, 44], toutput
            // should be:
                    // 5
                    // 99
                    // 76
                    // 68
            // ○ Test case 2: If you give this array to the function [11, “Sam”, 3, 7, “car”], output should
                    // be:
                    // 11
                    // 3
                    // car
        // Psedo code
                // create a function named evenIndex with one parameter array
                // loops though the array and logs values with even index
                // call and debug the function
        // code
                function evenIndex(parameter) {
                    for(let i=0; i < parameter.length; i++){
                        if(i%2==0){
                            console.log(parameter[i]);
                        }
                    }
                }
        // debug
                // evenIndex([5, 6, 99, 8, 76, 4, 68, 44]); // 4, 99, 76, 68
                // evenIndex([11,"Sam", 3, 7, "car"]) // 11,3,car
// Questions on built in JavaScript methods
                // Questions 9 and 10 are dependent on the sampleArray provided below:
               let sampleArray = [5, 6, 99, 8, 76, 4, 68, 44];

// Question 9
        // Write a function that takes the sampleArray as a parameter, removes the last element from the array,
        // adds a new value of "32" to the array and prints the new array on the console. Hint: use an array method
        // Psedo code
                // create a function named valueAdder with one parameter
                // using array method add the argument passed to the ennd of the array w/c is common for Q9 and Q10 (sampleArray)
                // debug and call the function
                // key obj stands for main object and val stands for value to be added
                function valueAdder(obj, val){
                    obj.push(val);
                }

                // valueAdder(sampleArray,77);
                // console.log(sampleArray);
// Question 10
                // Write a function that takes the sampleArray as an argument, sorts the array in ascending order and prints the sorted array on the console
                // Use the sort method. Make sure you understand just using the sort() method alphabetically.
            // You should use this sorting syntax - sort(function(a, b){return a-b});
            // Psedo code
            // create named arraySorter which input an array 
            // and our function will sort the given array using array method sort()
                    // call and debug the function
            // Code
            function arraySorter(parameter){
                return  parameter.sort((a,b)=> a-b);
            }
            // arraySorter(sampleArray)
            // console.log(sampleArray);
//  Questions on JavaScript objects
//  ****************************
            // The questions below ( questions 11 to 14) are based on the "evangadiClass" object provided below.
            let evangadiClass = {
                lengthOfCourse: "1 Month",
                website: "https://www.evangadi.com/",
                isChallenging: false,
                topicsCovered: ["HTML", "CSS", "Media Query", "JavaScript"],
                students: [
                {
                name: "Abebe",
                age: 34,
                sex: "M"
                },
                {
                name: "Kebede",
                age: 44,
                sex: "M"
                },
                {
                name: "Almaz",
                age: 27,
                sex: "F"
                },
                {
                name: "Challa",
                age: 22,
                sex: "M"
                },
                {
                name: "Chaltu",
                age: 19,
                sex: "F"
                } ] }
//  Question 11
                // ● Change the lengthOfCourse property of the object to "5 Month" and print the new object on the
                // console
                //  // Use the dot notation "." to call the property you want to change
            // Psedo code
                // change the value of object inside the object evangadiClass
                // from lengthOfCourse: "1 Month" to => lengthOfCourse "5 Month"
                // use dot notation and log the new result on the console
            // code
                evangadiClass.lengthOfCourse="5 Month"
                // console.log(evangadiClass);
// Question 12
                // Add "Bootstrap" at the end of the topicsCovered property and print the new object on the console
                // Use an array method
            // Code 
                evangadiClass.topicsCovered.push("Bootstrap")
                // console.log(evangadiClass);
// Question 13
            // Write a function that takes the "evangadiClass" object as an argument and calculates the average
            // age of the class. Print the result on the console.
            // Psedo code
                    // create a function named averageAge that takes evangadiClass object as an argument
                    // calculate average age of the student's and print on the console
                    // debug and invoke the function
            // Code
                function averageAge(parameter) {
                    let totalAge = 0;
                    let numberOfStudents = parameter.students.length;
                    for(let i = 0 ; i < parameter.students.length; i++ ){
                        totalAge = totalAge + parameter.students[i].age; 
                    }
                    let avg = totalAge / numberOfStudents;
                    return `The average age of the student's are ${avg} YO`
                }
                // console.log(averageAge(evangadiClass));
// Question 14
            // Write a function that takes the "evangadiClass" object as an argument and calculates the
            // percentage of male students in the class. Print the result on the console
                // psedo code
                        // create a function named sexRatioOfMale
                        // input one parameter which is evangadiClass
                        // loop though the object inside it which is students and calculate the percentage of male students
                        // call and debug the function
                // code
                        function sexRatioOfMale(parameter) {
                            let numberOfMale= 0;
                            let numberOfFemale= 0;
                            for(let i=0; i<parameter.students.length; i++){
                                if(parameter.students[i].sex=='M'){
                                    numberOfMale = numberOfMale + 1
                                }
                                else if(parameter.students[i].sex=='F'){
                                    numberOfFemale = numberOfFemale +1;
                                }
                            } 
                            return  `${(numberOfMale * 100) / (numberOfFemale + numberOfMale)}% are Males`;   
                        }
                        
                        // console.log(sexRatioOfMale(evangadiClass));
//  Question 15: Test the divisors of three
                        // Write a function that takes 2 parameters: a low and high number. Your goal is to print all
                        // numbers (on the console) between low and high, and for each of these numbers print
                        // whether or not the number is divisible by 3. If the number is divisible by 3, print the word
                        // "div3" directly after the number.
                // Psedo code
                        // create a function named div3
                        // input two numbers as an argument which are low and high 
                        // and checks weather the numbers b/n these numbers are divided by 3 
                        // if yes log div3 on console
                        // if not ዝም በለው or እርሳው
                // Code
                        function div3(low, high) {
                            for(let i= low; i<= high; i++){
                                if(i%3==0){
                                    console.log(`${i} "div3"`)
                                }
                            }
                        }
                // Debugging
                        // div3(10,20);
// Question 16: The famous coding interview question (FizzBuzz)
                        // Write a function that prints in the console the numbers from 1 to 100. But for multiples of
                        // three print “Fizz” instead of the number and for the multiples of five print “Buzz” and for
                        // numbers which are multiples of both three and five print "FizzBuzz".
                // Psedo code
                        // create a function named FizzBuzz
                        // then it loops from 1 to 100 and log all in the console but 
                        // print fizz for multiple of 3 and buzz for multiple of 5 and FizzBuzz for both secenerio
                        // call and debug the function
                // code
                        function FizzBuzz() {
                            for(let i = 1; i<=100; i++){
                                if(i%3==0 && i%5==0){
                                    console.log(`FizzBuzz (multiple of both 3 & 5) ${i}`)
                                }
                                else if(i%3==0){
                                    console.log(`Fizz (multiple of 3) ${i}`)
                                }
                                else if(i%5==0){
                                    console.log(`Buzz (multiple of 5) ${i}`)
                                }
                                else{
                                    console.log(i);
                                }
                            }
                        }    
                        // FizzBuzz()
    
// Question 17: Evens number
                        // An Evens number is an integer whose digits are all even. For example 2426 is an Evens
                        // number but 3224 is not. Write a function named isEvens that prints on the console 1 if its
                        // integer argument is an Evens number. The function prints 0 otherwise.
                    // Psedo code
                        // create a function which input a number and check weather the character are even 
                        // if yes log 1 to the console
                        // but if not 0 to the console
                        //  debug and call the function
                    // Code
                        function isEven(parameter) {
                            let stringParameter= parameter.toString()
                            for(let i = 0; i < stringParameter.length; i++){
                                if(parseInt(stringParameter.charAt(i))%2 !== 0){
                                    return 0;   
                                }
                            }
                          return 1;
                        }
                // Debug
                    console.log(isEven(42)); 
                    console.log(isEven(32));
