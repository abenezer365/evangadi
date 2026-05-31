// alert("Hey JS is connected!")

// Advanced JavaScript Algorithms - practice exercise
        // Question 1 Given an array of numbers, write a function that prints in the console another array
                    // which contains all the even numbers in the original array, which also have even indexes only.
                    // ○ Test 1: getOnlyEvens([1, 2, 3, 6, 4, 8]) prints [ 4]
                    // ○ Test 2: getOnlyEvens([0, 1, 2, 3, 4]) prints [0, 2, 4]

            //  Psedo Code
                    // create a function named getOnlyEvens with one parameter as an Array
                    //  validate weather the values are Array
                    //  if not prompt error message 
                    //  if yes mive on to the next step 
                    //  declare a variable to store new values (Array)
                    // check a number which have even index and even value 
                    // if it have adds the value to the declared  variable
                    // return the stored data 
                    // final touch and debug 
            // Code
                function getOnlyEvens(parameter) {
                    if(!Array.isArray(parameter)){
                        return `Eror with your input "${parameter}"`
                    }
                    let result = []
                    for(let i = 0; i< parameter.length; i++){
                        if(i%2==0 && parameter[i]%2==0){
                            result.push(parameter[i])
                        }
                    }
                    return result;
                }
            // Debugging
                    console.log(getOnlyEvens([1, 2, 3, 6, 4, 8])); //prints [4]
                    console.log(getOnlyEvens([0, 1, 2, 3, 4])); // prints [0, 2, 4]
                    console.log(getOnlyEvens("Check")); // The value you provided "Eror with your input "Check"  isn't an Array

        // Question 2  ● Create a function that takes a two-digit number as an parameter and prints "Ok" in
                    // the console if the given string is greater than its reversed digit version. If not, the
                    // function will print "Not ok"
                    // ○ Test 1: reverseCompare(72) prints "ok" because 72 > 27
                    // ○ reverseCompare(23) prints "Not ok", because 23 is not greater than 32
            // Psedo code
                   
            // code
                  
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
                    
                // Psedo code
                  
                // Code
                  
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
                  
                // code

                // Debugging 
                    // console.log(checkMeera([7, 4, 9])); // I am not a Meera array
                    // console.log(checkMeera([10, 4, 0, 5])) // I am a Meera array
                    // console.log(checkMeera([1, -6, 4, -3])) // I am not a Meera array
            // Question 5 (Dual array)
                    // ● Define a Dual array to be an array where every value occurs exactly twice. For example,
                    // {1, 2, 1, 3, 3, 2} is a dual array.The following arrays are not Dual arrays {2, 5, 2, 5, 5} (5
                    // occurs three times instead of two times) {3, 1, 1, 2, 2} (3 occurs once instead of two
                    // times) Write a function named isDual that returns 1 if its array argument is a Dual array.
                    // Otherwise it returns 0.
                // Psedo

                // Code

                //  Debugging 
                        // console.log(isDual([1, 2, 1, 3, 3, 2])); //I AM a Dual array "1,2,1,3,3,2"
                        // console.log(isDual([1, 2,3])); //I AM a Dual array "1,2,1,3,3,2"
                // Question 6
                        // ● Write a function that takes the number of seconds and returns the digital format clock
                        // time as a string. Time should be counted from 00:00:00.
                        // ○ Examples: digitalClock(5025) as "01:23:45" 5025 seconds is 1 hour, 23 mins, 45
                        // secs.
                        // ■ digitalClock(61201) as "17:00:01" No AM/PM. 24h format.
                        // ■ digitalClock(87000) as "00:10:00" It's 00:10 next day.
                    //Psedo code
                        // create a function named digitalClock with one parameter
                        // check weather the parameter is number and negetive
                        //     if yes "The value you provided [provided data] isn't appropriate value"
                        //     if it validates move on to the next step 
                        // declare a variable to store hour (using general formula store the hour)
                        // declare a variable to store Minute (using general formula store the minute)
                        // declare a variable to store Second (using general formula store the second)
                        // create a new variable to store the full digital clock 
                        //     using the method mentioned below concatanate all the values and return the variable 
                        // Final touch and debug
                    // General formula
                        // hour = second / 3600
                        // Minute = (second - (hour*3600))/60
                        // second = second-((hour*3600)+(Minute*60))
                    // Mind Map
                        // Maths.floor() => to round to down
                        // .toString() => to change number to String
                        // .padStart => to add some character before a value if it doesn't satisfy cerstain number of length
                        // to change type of data use
                            // String() => to change value to string
                            // Number() =. to change value to number
                    // code
                        function digitalClock(parameter) {
                            // 🚨 Validate input: Ensure the parameter is a non-negative number
                            if (typeof(parameter) != 'number' || parameter < 0) {
                                return `The value you provided ${parameter} isn't appropriate value`; // ❌ Invalid input message
                            }
                                 // ⏳ Calculate total hours by dividing seconds by 3600 (seconds in an hour)
                            let hour = Math.floor(parameter / 3600);

                                 // 🔢 Format hours to always show 2 digits (e.g., "01" instead of "1")
                            let formatedHour = hour.toString().padStart(2, "0");
                        
                                  // 🕒 Calculate remaining minutes after extracting hours
                            let minute = Math.floor((parameter - (hour * 3600)) / 60);
                        
                                  // 🔢 Format minutes to always show 2 digits (e.g., "05" instead of "5")
                            let formatedMinute = minute.toString().padStart(2, "0");
                        
                                    // ⏱️ Calculate remaining seconds after extracting hours and minutes
                            let second = Math.floor(parameter - ((hour * 3600) + (minute * 60)));
                        
                                   // 🔢 Format seconds to always show 2 digits (e.g., "09" instead of "9")
                            let formatedSecond = second.toString().padStart(2, "0");
                        
                                    // 🌟 Handle hours greater than 24 by using modulo 24 (e.g., 274 hours becomes 10 hours)
                            formatedHour = (hour % 24).toString().padStart(2, "0");
                        
                                    // 🕰️ Combine formatted hours, minutes, and seconds into a time string
                            let time = `${formatedHour}:${formatedMinute}:${formatedSecond}`;
                        
                                    // 🎉 Return the beautifully formatted time
                            return time;
                        }
                        
                        // Debugging: Test cases to ensure the function works as expected
                        console.log(digitalClock(3661)); // ✅ Print "01:01:01"
                        console.log(digitalClock(86399)); // ✅ Print "23:59:59"
                        console.log(digitalClock(3600)); // ✅ Print "01:00:00"
                        console.log(digitalClock(71)); // ✅ Print "00:01:11"
                        console.log(digitalClock(986757)); // ✅ Print "10:05:57" instead of "274:05:57" after line 145 code
                        console.log(digitalClock(86757)); // ✅ Print "00:05:57"
            