// alert("your JS file is connected!!");
        // Question 1
                // ● Define a simple function named myFirst that prints the word "Hello" on the console
                        // ○ First define the function
                        // ○ Then call the function
                // psedo code
                   //  create a function named myFirst
                   // write "Hello" in the console
                   // call function
                // code
                  function myFirst() {
                    console.log("Hello"); 
                  }
                  myFirst();

         //   Question 2
                //   ● Define a function called mySecond that takes a parameter and prints the parameter on console
                            //   ○ Feel free to give any value as a parameter in your function
                // psedo code
                     // create a function named mySecond
                     // input a parameter named second
                     // declare a variable named a
                     // store the value(argument) on the variable
                     // output the variable a to the console
                     // call the function
                // code
                    function mySecond(second) {
                        // let a = second;
                        console.log(second)
                    }
                    mySecond("Abenezer");
            
        // Question 3
                // ● Define a function called myThird that takes a parameter and prints the parameter on the 
                    // console. But, it uses mySecond function to print the parameter on the console
                
                    // psedo code
                        // create a function named myThird
                        // input a parameter named third
                        // invoke the function mySecond
                        // pass the parameter third for mySecond function
                        // invoke the function

                    function myThird(third) {
                        mySecond(third);
                    }
                    myThird("Amanuel");

        // // Question 4
                // ● Write a function named myFourth that takes an array as a parameter and prints only the first value of the array on the console.

                // psedo code
                    // create a function named myForth
                    // input a parameter named a as an array
                    // create a variable named forth and store the array on it
                    // log the first index[0] on the console
                    // invoke the function
                // code
          
                function myForth(forth) {
                    if(forth.length>0){
                    let a = forth;
                    console.log(a[0]);}
                    else{
                        console.log("Please provide array with value")
                    }
                }
                myForth([undefined ,1, "string", true, false, null]);

          // Question 5
                // ● Write a function named myFifth that takes an array with two numbers in it as a parameter and  prints the sum of the two numbers on console
              // psedo code
                    // create a function named myFifth
                    // input a parameter named fifth as an array
                    // check wheather the given values of the array are equal to numbers
                    // if yes add the first and second index and store it in the variable named a
                    // log value of a (asum of the arrays)
                    // return the value
                    // if not log Please enter numerical value on the console
                    // call the function
              // code
                function myFifth(fifth) {
                    if(typeof(fifth[0])=='number' && typeof(fifth[1])=='number'){
                        let a = fifth[0]+ fifth[1];
                        console.log(a);
                        return a;
                    }
                    else{
                        console.log("Please enter numerical value");
                    }
                }
                myFifth([3,82]);

            //  Question 6
                    // ● Write a function that takes an integer minutes and converts it to seconds.

                    // psedo code
                            // create a function named mySixth
                            // input a parameter named sixthh as a number only
                            // check weather the parameter is a number
                            // if yes multiply the value by 60 and concatanate phrase "sec" store it on a variable
                            // if not log Please enter numerical value only on the console

                    // code
                        function mySixth(sixth) {
                            if(typeof(sixth)=='number'){
                                let a = (sixth*60) + " sec";
                                console.log(a);
                            }
                            else{
                                console.log("Please enter numerical value only");
                            }
                        }
                        mySixth(2);
                        mySixth("A");

            // Question 7
                        // ● Create a function that takes a number as a parameter, increments the number by +1 and 
                        // returns the result.

                 // psedo code
                        // create a function named mySeventh
                        // input parameter named seventh
                        // store the argument passed in the variable named a
                        // increment value of a
                        // return the icremented value
                        // call the function

                // code
                        function mySeventh(seventh) {
                            if(typeof(seventh)=='number'){
                                let a = seventh + 1; 
                                return a; 
                                // return ++seventh; // another method
                            }
                            else{
                                return "Please provide numerical value only"
                            }
                        }
                // Debugging
                       console.log(mySeventh(4));
                       console.log(mySeventh("4"));
                       console.log(mySeventh("Abel"))
                        
                        
                
             // Question 8
                        // ● Write a function that takes the base and height of a triangle and returns its area.

                    // psedo code
                        // create a function named myEighth
                        // input two parametrs base and height
                        // do area of triangel using formula A= (bxh)/2
                        // return the value
                        // call the function with two arguments
                        // note:  //  BODMAS -> bracket -> of -> division -> multiplication -> addition -> subtraction
                    // code

                       
                        function myEighth(base, height) {
                            let a = (base * height)/2;
                            console.log(a);
                        }
                        myEighth(3,6)
                    
             // Question 9
                    // ● Create a function that returns the total number of legs of all the animals. In this challenge, a 
                        // farmer is asking you to tell him how many legs can be counted among all his animals. The 
                        // farmer breeds three species (chickens = 2 legs, cows =, 4 legs, pigs = 4 legs). Remember: the 
                        // farmer wants to know the total number of legs and not the total number of animals.

                    // psedo code
                        // create a function legCounter
                        // input three parameters in the order chicken -> cow - > pig
                        // multiply the given number of animals by appropriate number of leg
                        // add the total number of leg and return the value concatanating with legs
                        // call the function with three arguments
                    // code

                        function legCounter(chicken, cow, pig) {
                            let chickenLeg = chicken * 2;
                            let cowLeg= cow * 4;
                            let pigLeg = pig*4;
                            let total = (chickenLeg + cowLeg + pigLeg) + " legs" ;
                            console.log(total);
                        }
                        legCounter(2, 3, 5);
                        legCounter("animal", 2, 3);

             // Question 10 (not from edabit.com)
                        // ● Create a function that takes an array containing only TWO numbers as a parameter and returns 
                        // a value that is 3 times the first element of the array.
                        
                        // psedo code
                            // cretae a function myTenth
                            // input an array with 2 inputs as number only
                            // multiply the first element by 3 and log value on the console
                            // call the function
                        // code

                        function myTenth(tenth) {
                            if(typeof(tenth[0])=='number' && typeof(tenth[1])=='number'){
                                let a= tenth[0] * 3;
                                console.log(a);
                                return a;
                            }
                            else{
                                console.log("please provide numerical values only!")
                            }
                        }   
                        myTenth([2,3])
                        myTenth("abel", 5);
            // Question 11
                     // ● Create a function that returns true when num1 is equal to num2; otherwise return false.
                    //  psedo code
                        // create a function named equalizer
                        // input two numbers in the parameter (num1, num2)
                        // check weather the numbers are equal and
                        // if yes return true
                        // if not return false
                        // call the function
                    // code
                        function equalizer(num1, num2) {
                            if(num1==num2){
                                console.log(true);
                            }
                            else{
                                console.log(!true);
                            }
                        }
                        equalizer(2,2)
                        equalizer("2", 2)
                        equalizer("Abel", 1)
                // Question 12
                        // ● Create a function that takes an integer and returns true if it's divisible by 100, otherwise return false.
                        
                        // psedo code 
                            // create a function named divisor
                            // input a number dividend
                            // check weather it is didvisible by 100
                            // if yes return true
                            // if not return false
                            // call the function with one argument (number)
                        // code
                            function divisor(dividend) {
                                if(dividend%100==0){
                                    console.log(true);
                                }
                                else{
                                    console.log(false);
                                }
                            }
                            divisor(200);
                            divisor("abel");
                            divisor("89");
                 // Question 13
                            // ● Create a function that takes a number as an argument and returns "even" for even numbers 
                            // and "odd" for odd numbers.

                            //psedo code
                                // create a function named classifier
                                // input a number check
                                // check weather the number is even or odd
                                // if even log even on the console
                                // if odd log odd on the console
                                // call the function with one argument
                            // code
                                function classifier(check) {
                                    if(typeof(check)=='number'){
                                    if(check%2==0){
                                        console.log("even")
                                    }
                                    else{
                                        console.log("odd")
                                    } 
                                    }
                                    else{
                                        console.log("Please input appropriate value!!")
                                    }
                                }
                                classifier(10);
                                classifier("abel");
                                classifier(17);
                // Question 14
                        // ● Create a function that returns
                                // ○ “Invalid score” if score is above 100 or score is a negative number
                                // ○ “Grade A” when score is between 90 and 100 (both 90 and 100 included)
                                // ○ “Grade B” when score is between 80 and 89 (both 80 and 89 included)
                                // ○ “Grade C” for any score below 79

                            // psedo code
                                // create a function result
                                // input a number
                                // respond appropriate phrase based up on the given argument
                                // call the function

                            // code
                                function result(level) {
                                    if(level>100  || level < 0){
                                        console.log("Invalid score");
                                        return;
                                    }
                                    else if(level >= 90 && level<=100 ){
                                        console.log("Grade A");
                                        return;
                                    }
                                    else if(level >= 80 && level<=89 ){
                                        console.log("Grade B");
                                        return;
                                    }
                                    else{
                                        console.log("Grade c");
                                        return;
                                    }
                                }
                                result(120);
                                result(100);
                                result(88);
                                result(65);
                                result(-20);
                                result(0);
