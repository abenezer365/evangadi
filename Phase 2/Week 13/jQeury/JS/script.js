// Question 1: 
// The following three questions are based on the two paragraphs under the section which says, 
// "For Question 1". 
// 1.1. Select the element with an id of "sample1" using jQuery. 
// 1.2. Print the element itself on the console upon page refresh. 
// 1.3. 
// Print the content of the element on the console upon page refresh. Use jQuery 
// to select the content of the element

        // 1.1
            $(window).on("load", ()=>{
                console.log($("#sample1"));
            })
        //1.2
            $(window).on("load", ()=>{
                console.log($("#sample1").html());
            })
        //1.3
            $(window).on("load", ()=>{
                console.log($("#sample1").text());
            })
// Question 2: 
// The following questions are based on the HTML code found under the section labeled "For 
// question 2". 
// 2.1. Select the element with an ID of "techCompanies" and display it on your console. 
// 2.2. 
// How many tech companies are listed under the ul element with an id 
// of "techCompanies"? 
// 2.3. Select all elements with a class of "red" and display them on the console. 
// 2.4. Create a new li HTML element with a content of "Facebook" and display it on console 
// 2.5. Give the newly created element a class of "blue" using jQuery 
// 2.6. Append the newly created element next to the the "Sony" <li> element 
// 2.7. 
// How many of the tech companies are labeled blue? Find the result using jQuery and 
// display the result inside the "blueCompanies" div.

            // 2.1
                let techCompanies = $("#techCompanies");
                    console.log(techCompanies);
            // 2.2 
                let techChilds = techCompanies[0].children.length;
                    console.log(techChilds);
            // 2.3
                let reds = $(".red");
                console.log(reds);
            // 2.4
                let newLi = $("<li></li>").text("Facebook");
                console.log(newLi);
            // 2.5
                newLi.addClass("blue");
            // 2.6
                techCompanies.append(newLi);
            //2.7
                let blueCompanies = $("#blueCompanies");
                let blues = $("<div>").text($(".blue").length);
                blueCompanies.append(blues);

// Question 3: 
// A form with two text fields is provided under the section which says "For question 3". Write a 
// jQuery code which takes the values of the two fields, checks if they are number values and 
// calculate the sum and average of the two numbers. 
// 3.1. Display the result on the console 
// 3.2. Display the result underneath the form 
// 3.3. 
// If any of the numbers provided is not a number, display a message that says "Please 
// enter numerical values only" underneath the form

        let form = $("#adder");
        form.on("submit", (e)=>{
            e.preventDefault()
            let first = $("#input1").val();
            let second = $("#input2").val();
            let place = $("#sum")
            if (first === "" || second === "") {
                if(first === ""){
                    $("#input1").css("background-color","pink")
                }
                if(second === ""){
                    $("#input2").css("background-color","pink")
                }
                place.text("Please fill in both fields.");
                return; 
            }
            let firstNum = Number(first);
            let secondNum = Number(second);
            if(isNaN(firstNum) || isNaN(secondNum)){
                place.text("Please enter numerical values only.");
                return; 
            }
            let answer = `Sum : ${firstNum+secondNum}, Average: ${(firstNum+secondNum)/2}`;
            place.text(answer);
        }
    )

// Question 4: 
// Create an HTML form which asks users to provide their First name, Last name and Email 
// address. All the fields should be labeled as required. Once the user submits, write a JavaScript 
// function that checks if all the fields are provided. If not, it should show an error message above 
// the form. 
// If the user provides all the values, hide the form input fields, and display all the values provided 
// by the user on the browser.
    let container = $("#form2-container")
    let form2 = $("#form2");
    form2.on("submit", (e)=>{
        e.preventDefault();
        let fname = $("#fname");
        let lname = $("#lname");
        let email = $("#email");
        let isValid = true;
        if(fname.val()===""){
            $(".place1").text("⚠️Please enter your first name");
            $("#fname").css("background-color","pink");
            isValid = false;
        }else {
            $(".place1").text(""); 
            fname.css("background-color", ""); 
            
        }
        if(lname.val()===""){
            $(".place2").text("⚠️Please enter your last name");
            $("#lname").css("background-color","pink");
            isValid = false;
        }else {
            $(".place2").text("");
            lname.css("background-color", "");
            
        }
        if(email.val()===""){
            $(".place3").text("⚠️Please enter your email");
            $("#email").css("background-color","pink");
            isValid = false;
        }else {
            $(".place3").text("");
            email.css("background-color", "");
        }
        if(isValid){
        container.hide();
        $(".submitted").show();
        $(".submitted .fname").text(fname.val());
        $(".submitted .lname").text(lname.val());
        $(".submitted .email").text(email.val());
        $("html, body").animate({
            scrollTop: $(".submitted").offset().top
        }, 5000);
        }
      }
    )


    
