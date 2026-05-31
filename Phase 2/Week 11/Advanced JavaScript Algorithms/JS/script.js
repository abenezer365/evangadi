// alert("Hey JS is connected!")

// Advanced JavaScript Algorithms - practice exercise
        // Question 1 Given an array of numbers, write a function that prints in the console another array
                    // which contains all the even numbers in the original array, which also have even indexes only.
                    // ○ Test 1: getOnlyEvens([1, 2, 3, 6, 4, 8]) prints [ 4]
                    // ○ Test 2: getOnlyEvens([0, 1, 2, 3, 4]) prints [0, 2, 4]

            //  Psedo Code
                    // Create a function named getOnlyEvens which have one parameter
                    // Check weather the argument passed is an array  
                    //     if not an array print "The value you provided" + Array provided + "isn't an Array"
                    //     if yes move on to the next step =>
                    // Iterating through the numbers in the array
                    //     using for() loop
                    // check for conditions below
                    //     1st numbers should have even index
                    //     2nd number should be even numbers
                    // Finaly print the number w/c satisfy both twoscenerios above
            // Code
                    function getOnlyEvens(parameter) {
                        if(!(Array.isArray(parameter))){
                            return `The value you provided "${parameter}" isn't an Array `;
                        }
                        let result=[]
                        for(let i = 0; i < parameter.length; i++){
                            if(i%2==0 && parameter[i]%2==0){
                                result.push(parameter[i]);
                            }
                        }
                        return result;
                    }
            // Debugging
                    // console.log(getOnlyEvens([1, 2, 3, 6, 4, 8])); //prints [4]
                    // console.log(getOnlyEvens([0, 1, 2, 3, 4])); // prints [0, 2, 4]
                    // console.log(getOnlyEvens("Check")); // The value you provided "Check" isn't an Array



                    

        // Question 2  ● Create a function that takes a two-digit number as an parameter and prints "Ok" in
                    // the console if the given string is greater than its reversed digit version. If not, the
                    // function will print "Not ok"
                    // ○ Test 1: reverseCompare(72) prints "ok" because 72 > 27
                    // ○ reverseCompare(23) prints "Not ok", because 23 is not greater than 32
            // Psedo code
                    // create a function named reverseCompare which input two digit number only
                    //     we need if() validation
                    //       if not print The value you provided "value passed" isn't a two digit 
                    //         if yes move on to the next step
                    // then it stores the inputed value in one variable
                    // and it stores the reversed value on another variable
                    // Prints Ok or Not ok based on the f/f scenerio's
                    //     1st if the given number is greater than it's reversed form return OK
                    //     2nd if the given number is greater than it's reversed form return Not Ok
                    // finalyze and debbugg 
            // code
                    function reverseCompare(parameter){
                        if (typeof parameter !== "number" || parameter < 10 || parameter > 99) {
                            console.log(`The value you provided "${parameter}" isn't a valid two-digit number.`);
                            return;
                        }
                        let original = parameter;
                        let reversed = parseInt(parameter.toString().split('').reverse().join(''));
                        if(original>reversed){
                            return "Ok!";
                        }
                        if(original == reversed){
                            return "YO they are equal 😂"
                        }
                        if(reversed>original){
                            return "Not Ok!"
                        }
                    }
            // Debugging
                    // console.log(reverseCompare(73)); // print Ok!
                    // console.log(reverseCompare(23)); // print Not Ok!
                    // console.log(reverseCompare(856)); // print The value you provided "856" isn't two digit Bruh
                    // console.log(reverseCompare(55)); // print "YO they are equal 😂"

        // Question 3
                    // ● Write a function that takes a positive integer and returns the factorial of the number.
                    // Notes: The factorial of 0 is 1. Ex: factorial seven is : 1 × 2 × 3 × 4 × 5 × 6 × 7. The
                    // factorial of any positive integer x is x * (x - 1) * (x - 2) * . . . . . . * 1 (ex: factorial of 4 is
                    // 4 * 3 * 2 * 1 = 24)
                    // ○ Test 1: returnFactorial(5) outputs 120
                    // ○ Test 2: returnFactorial(6) outputs 720
                    // ○ Test 3: returnFactorial(0) outputs 1
                // General formula
                    // factorial(x) = (x-(x-1))*(x-(x-2)*... x) 
                // Psedo code
                    // create a function named returnFactorial with one parameter
                    // check weather the argument passed is posistive number
                    //     if not return The value you provided "Isn't a posistive integer"
                    //     if yes move on to the next step 
                    // using the general formula interpreting comcept of for loop return expected values
                    //  like returnFactorial(5) // outputs 120
                    //       returnFactorial(6) //outputs 720
                    //       returnFactorial(0) //outputs 1
                // Code
                    function returnFactorial(parameter) {
                        if(typeof(parameter)!='number' || parameter<0){
                            return `The value you provided "${parameter}" Isn't a appropriate value.`
                        }
                        let result= 1;
                        for(let i=2; i<= parameter;i++){
                            result = result * i;
                        }
                        return result;
                    }
                // debugging
                    // console.log(returnFactorial(5)) // outputs 120);
                    // console.log(returnFactorial(6)) //outputs 720);
                    // console.log(returnFactorial(0)) //outputs 1);
                    // console.log(returnFactorial("Abebe")) //outputs 1);
            // Question 4 (Meera array)
                    // ● A Meera array is defined to be an array containing only numbers as its elements and for
                    // all n values in the array, the value n*2 is not in the array. So [3, 5, -2] is a Meera array
                    // because 3*2, 5*2 or 2*2 are not in the array. But [8, 3, 4] is not a Meera array because
                    // 2*4=8 and both 4 and 8 are elements found in the array. Write a function that takes an
                    // array of numbered elements and prints “I am a Meera array” in the console if its array
                    // does NOT contain n and also n*2 as value. Otherwise, the function prints “I am NOT a
                    // Meera array”
                    // ○ Test 1: checkMeera([10, 4, 0, 5]) outputs “I am NOT a Meera array” because 5 *
                    // 2 is 10
                    // ○ Test 2: checkMeera([7, 4, 9]) outputs “I am a Meera array”
                    // ○ Test 1: checkMeera([1, -6, 4, -3]) outputs “I am NOT a Meera array” because -3
                    // *2 is -6
                // Psedo code
                    // create a function named checkMeera which input an array as argument
                    // check and validate the array
                    // if yes check for values w/c have half of there value 
                    //  if yes return "I am a Meera array" if not "I am not a Meera array"
                // code
                    function checkMeera(parameter) {
                        if(!(Array.isArray(parameter))){
                            return `The value you provided "${parameter}" isn't an Array `;
                        }
                        let hasHalf=false;
                        for(let i= 0; i<parameter.length;i++){
                            for(let j =0; j<parameter.length; j++){
                                if(i!=j && parameter[i]/2 == parameter[j]){
                                    hasHalf = true;
                                    break;
                                }
                            }
                           if(hasHalf===false){
                            return `I am not a Meera array "${parameter.toString()}"`
                           } 
                         }
                        return `I am a Meera array "${parameter.toString()}"`
                        }
                        // or 
                        function checkMeera2(parameter) {
                            if(!(Array.isArray(parameter))){
                                return `The value you provided "${parameter}" isn't an Array `;
                            }
                            for(let i= 0; i<parameter.length;i++){
                                if(parameter.includes(parameter[i]*2)){
                                    return `I am not a Meera array "${parameter.toString()}"`
                                } 
                            }
                            return `I am Meera array "${parameter.toString()}"`
                        }
                           

                // Debugging
                    // console.log(checkMeera2([10, 4, 0, 5])); // "I am NOT a Meera array" (because 5 * 2 = 10 exists)
                    // console.log(checkMeera2([7, 4, 9])); // "I am a Meera array" (no element's double exists)
                    // console.log(checkMeera2([1, -6, 4, -3])); // "I am NOT a Meera array" (because -3 * 2 = -6 exists)
                    // console.log(checkMeera2([3, 5, -2])); // "I am a Meera array" (no element's double exists)
            // Question 5 (Dual array)
                    // ● Define a Dual array to be an array where every value occurs exactly twice. For example,
                    // {1, 2, 1, 3, 3, 2} is a dual array.The following arrays are not Dual arrays {2, 5, 2, 5, 5} (5
                    // occurs three times instead of two times) {3, 1, 1, 2, 2} (3 occurs once instead of two
                    // times) Write a function named isDual that returns 1 if its array argument is a Dual array.
                    // Otherwise it returns 0.
                // Psedo
                        // create a function named isDual with one parameter array 
                        // check weather the value insidde the array exactly recure 2 times
                        // if yes they are dual so print (1), if not not they aren't dual so print (0)
                // Code
                        function isDual(parameter) {
                            if(!(Array.isArray(parameter))){
                                return `The value you provided "${parameter}" isn't an Array `;
                            }
                            for(let i = 0; i < parameter.length;i++){
                                let count=0;
                                for(let j=0; j<parameter.length; j++){
                                    if(parameter[i]==parameter[j]){
                                        count++;
                                    }
                                }
                                if(count !== 2){
                                    return `0 - I AM NOT a Dual array "${parameter.toString()}"`;
                                }
                            }
                            return `1 - I AM a Dual array "${parameter.toString()}"`;
                        }
                    //  Comment from my big brother

                                // Time Complexity Analysis
                                // The function isDual has a nested loop structure:
                                
                                // The outer loop iterates over each element in the array (for (let i = 0; i < parameter.length; i++)).
                                
                                // The inner loop also iterates over each element in the array (for (let j = 0; j < parameter.length; j++)).
                                
                                // For each element in the outer loop, the inner loop runs n times (where n is the length of the array).
                                //  Therefore, the total number of iterations is n * n, which means the time complexity is O(n²).
                        //  How to Improve to O(n)
                                // To improve the time complexity to O(n), you can use a hash map (or object) to count the occurrences
                                //  of each element in the array. This avoids the need for nested loops. Here's how you can do it:
                                // Use a hash map to store the frequency of each element.
                                // Iterate through the array once to populate the hash map.
                                // Iterate through the hash map to check if all elements occur exactly twice.

                    // Debugging
                        console.log(isDual([1, 2, 1, 3, 3, 2])); //I AM a Dual array "1,2,1,3,3,2"
                        console.log(isDual([1, 2,3])); //I AM NOT a Dual array "1,2,1,3,3,2"
                // Question 6
                        // ● Write a function that takes the number of seconds and returns the digital format clock
                        // time as a string. Time should be counted from 00:00:00.
                        // ○ Examples: digitalClock(5025) as "01:23:45" 5025 seconds is 1 hour, 23 mins, 45
                        // secs.
                        // ■ digitalClock(61201) as "17:00:01" No AM/PM. 24h format.
                        // ■ digitalClock(87000) as "00:10:00" It's 00:10 next day.
                    //Psedo code
                        // create a function named digitalClock(second as an argument)
                        // create an array to store the datas
                        // change the second given to appropriate HH: MM: SS format 
                        //     using general formula
                        //         hour= second(parameter)/3600 and use method round
                        //         minute= leftover(parameter%3600)/60
                        //         seconds= parameter(second)-((hour*3600)+(minute*60))
                        // store the values using concatanation +
                        // return the values
                    // Code
                        function digitalClock(parameter) {
                            if (typeof(parameter) != 'number' || parameter < 0) {
                                return `The value you provided ${parameter} isn't appropriate value`;
                            }
                            let hour = Math.floor(parameter / 3600);
                            let formatedHour = hour.toString().padStart(2, "0");
                            let minute = Math.floor((parameter - (hour * 3600)) / 60);
                            let formatedMinute = minute.toString().padStart(2, "0");
                            let second = Math.floor(parameter - ((hour * 3600) + (minute * 60)));
                            let formatedSecond = second.toString().padStart(2, "0");
                                    formatedHour = (hour % 24).toString().padStart(2, "0");
                            let time = `${formatedHour}:${formatedMinute}:${formatedSecond}`;  
                            return time;
                        }
                    //  Debugging         
                            console.log(digitalClock(3661)); // Print "01:01:01"
                            console.log(digitalClock(86399)); // Print "23:59:59"
                            console.log(digitalClock(3600)); // Print "01:00:00"
                            console.log(digitalClock(71)); // Print "00:01:11"
                            console.log(digitalClock(86757)); // Print "10:05:57" instead of "274:05:57" after line 145 code
                            console.log(digitalClock(86757)); // Print "00:05:57"

