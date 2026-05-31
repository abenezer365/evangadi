// alert("JS is connected");
        // Question 5
                 // Write a function named myFifth that takes an array with two numbers in it as a parameter and 
                 // prints the sum of the two numbers on console

        // psedo code
                // create a function named myFifth
                // input aparametre named fifth
                // check weather the parameter is number
                // if yes add the numbers inside an array
                // if not "Please enter numerical value"
                // Invoke the function
        // code                 //fifth= [3,4]
                function myFifth(fifth) {
                    if(typeof(fifth[0])=='number' && typeof(fifth[1])=='number'){
                        // let a = fifth[0] + fifth[1];
                        return fifth[0] + fifth[1];
                    }
                    else{
                        return "Please enter numerical value"
                    }
                }
                // debugging
               console.log( myFifth([3,4]))
               console.log( myFifth([3,"4"]))
                console.log(myFifth([3,"Abel"]))

         // Question 8
                //  Write a function that takes the base and height of a triangle and returns its area.

            // psedo code
                // create a function named triArea
                // input two parameter named b for base and h for height
                // using the general formula of area of triangle 
                // multiplies base by height and devides the result by 2
                // return the value
            // code 
                    function triArea(b,h) {
                        let a= (b*h)/2;
                        return a;
                    }
            // debugging
                    console.log(triArea(3,4)); //6 
                    console.log(triArea(3,"Abel")); //NaN
                    console.log(triArea(3,4)); //6
                











    // Question 11
             // ● Create a function that returns true when num1 is equal to num2; otherwise return false.
    // Psedo code
        // declare a function named equalizer
        // input two parameter named num1, num2
        // check weather the two arguments are equal
        // if yes return true
        // if not return false
        // invoke the function
    // code
        function equalizer(num1, num2) {
           if(typeof(num1)=='number' && typeof(num2)=='number'){
                if(num1==num2){
                    return true;
                }
                else{
                    return false;
                }
           }
           else{
            return "Please enter numerical value";
           }
        }
    // debugging
        console.log(equalizer(2,2));
        console.log(equalizer(2,5));
        console.log(equalizer(2,"2"));
        console.log(equalizer(2,"Abel"));

    // Question 13
                // ● Create a function that takes a number as an argument and returns "even" for even numbers 
                // and "odd" for odd numbers.
    // Psedo code
                // declare a function named divisor
                // input one parameter
                // check weather the given argument is divisible by 100 and
                // if yes return true
                // if not return false
                // invoke the function
    // code                 let dividend = 160
        function divisor(dividend) {
            if(isNaN(dividend)){
                 return "Please provide as number only";
            }
            else{
                if(dividend%100==0){
                   return true;
               }
               else{
                  return false;
                } 
               
            }
           
        }
    // Debugging
        // divisor(500);
        // divisor("Abel");
        console.log(divisor(500));
        console.log(divisor("Abel"));
    
        // Question 13
            // ● Create a function that takes a number as an argument and returns "even" for even numbers 
            // and "odd" for odd numbers.
        // psedo code
            // declare a function named evenOrOdd
            // input one parameter to be checked named num
            // check weather the argument is divisible by 2
            // if yes return even
            // if not return odd
            // Invoke the function
        // code
            function evenOrOdd(num) {
               if(typeof(num)=='number'){
                if(num%2===0){
                        return "even";
                    }
                    else{
                        return "odd";
                    }
                }
               else {  
                return "Please provide numerical value";
                
            }
        }
        // Debugging
            console.log(evenOrOdd(5));
            console.log(evenOrOdd(8));
            console.log(evenOrOdd("8"));
            console.log(evenOrOdd("Abel"));

        // Question 14
            // ● Create a function that returns
                // ○ “Invalid score” if score is above 100 or score is a negative number
                // ○ “Grade A” when score is between 90 and 100 (both 90 and 100 included)
                // ○ “Grade B” when score is between 80 and 89 (both 80 and 89 included)
                // ○ “Grade C” for any score below 79
        // psedo code
            // create a function named scoreTracker
            // input one parameter named score
            // check weather the score is set to appropriate score appendix
            // return expected value when the given score ranges within frame of reference
            // call the function
                            // score = -5
        // code
            function scoreTracker(score) {
                if(score>100 || score<0){
                    return "Invalid score";
                }
                else if(score>=90 && score<=100){
                    return "Grade A"
                }
                else if(score>=80 && score<=89){
                    return "Grade B";
                }
                else{
                    return "Grade C";
                }
                }
            
        
        
      // Debugging
        console.log(scoreTracker(120)); // Invalid score
        console.log(scoreTracker(90)); // Grade A
        console.log(scoreTracker(85)); // Grade B
        console.log(scoreTracker(60)); // Grade C
        console.log(scoreTracker(-5)); //Invalid score
     