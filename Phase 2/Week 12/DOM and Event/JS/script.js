        // Question 1: The following three questions are based on the two paragraphs under the  section which says 
                        // "For Question 1" in the index.html file. 
                            // 1.1 Select the element with an id of "sample1". 
                            // 1.2 Print the element itself on the console upon page refresh. 
                            // 1.3 Print the content of the element on the console upon page refresh. 
                // Hint: Use the "textContent" property to select the content

        // Code

                let sample1 = document.getElementById("sample1");
                document.addEventListener("DOMContentLoaded", ()=>{
                    console.log(sample1);
                    console.log(sample1.innerText);
                }
                );
               



                
        //  Question 2: The following questions are based on the HTML code found under the section labeled 
                // "For question 2". 
                // 2.1 Select the element with an ID of "techCompanies" and display it on your  console. 
                    // (Do not use "querySelector" for this question) 
                // 2.2 Use "querySelector" to select the element with an ID of "techCompanies" and display it on your 
                    // console. 
                // 2.3 How many tech companies are listed under the ul element with an id of "techCompanies"? Use 
                    // "querySelectorAll" to count the total. 
                // 2.4  Select all elements with a class name of "red" and display them on the  console. Use both 
                        // "querySelectorAll" and "getElementByClass" 
                // 2.5  Create a new li HTML element with a content of "Facebook" and display it on console 
                // 2.6 Give the newly created element a class of "blue" using JavaScript 
                // 2.7 Append the newly created element next to the the "Sony" li element 
                // 2.8  How many of the tech companies are labeled blue? Find the result  using JavaScript and display 
                    //  the result inside the "blueCompanies" div.

        // Code
            
            let byIDtechCompanies = document.getElementById("techCompanies");
        //     console.log(byIDtechCompanies);
            let byQeurytechCompanies = document.querySelector("#techCompanies");
            // console.log(byQeurytechCompanies);
        
            let byClass = document.getElementsByClassName("red");
            // console.log(byClass);
            let byQeuryAll = document.querySelectorAll(".red");
            // console.log(byQeuryAll);

                let init = document.querySelectorAll("#techCompanies")[0].children.length;
        
                console.log(init);

            let newLI = document.createElement("li");
            newLI.className="blue"
            newLI.textContent = "Facebook"
        //     console.log(newLI);

                 byIDtechCompanies.append(newLI)
                let blueCompanies = document.querySelectorAll(".blue")
                console.log(blueCompanies);
                let value = document.createElement("h3") ;
                value.textContent = blueCompanies.length;
                let newParent = document.getElementById("blueCompanies");
                newParent.append(value)





        // Question 3: 
                // Change the background color of the page to light-blue (#99ecff) when clicked on the text 
                // that says "Yes". If there is a background color set already, change it to none when clicked 
                // on "No" 
                // Hint: First, write two functions to alter the backgroundColor of the page. One to add a 
                // background color, another to remove. Then, select the "yesBackground" or 
                // "noBackground" element and bind the selected element with the click event. Finally, 
                // attach the function you wrote to alter the background color when the respective element 
                // is clicked on.

        // Code


                let yes = document.getElementById("yesBackground");
                let no = document.getElementById("noBackground");
                yes.style.backgroundColor="white";
                no.style.backgroundColor="white";
                yes.addEventListener("click", ()=>{
                        document.body.style.backgroundColor="79a8ff";
                });

                no.addEventListener("click", ()=>{
                        if(document.body.style.backgroundColor="79a8ff"){
                                document.body.style.backgroundColor="";
                        }

                })





        // Question 4: 
                // A form with two text fields is provided under the section which says "For question 4". 
                // Write a JavaScript code which takes the values of the two fields, checks if they are 
                // number values and calculate the sum of the two numbers. 
                // 1. Display the result on the console 
                // 2. Display the result underneath the form 
                // 3. If any of the numbers provided is not a number, display a message that says 
                        // "Please enter numerical values only" underneath the form

        // Code
        let form = document.getElementById("adder");
        let error = document.getElementById("error");
        form.addEventListener("submit", (event)=>{
                event.preventDefault();

                let firstValue = document.getElementById("first-value").value.trim();
                 let num1 = parseFloat(firstValue);
                 let secondValue = document.getElementById("second-value").value.trim();
                 let num2 = parseFloat(secondValue);
                 if (firstValue.length === 0 || secondValue.length === 0 || isNaN(num1) || isNaN(num2)) {
                        error.textContent = "!! Error with your input !!";
                        error.style.backgroundColor = "red";
                        error.style.color = "white";
                        error.style.padding= "10px"
                        error.style.width= "200px"
                        return;
                    }
                
                let parent = document.getElementById("sum");
                parent.textContent = `Sum = ${num1 + num2}`;
                
        }
        )