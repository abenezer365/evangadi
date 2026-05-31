// Question 1: 
// The following three questions are based on the two paragraphs under the section which says, 
// "For Question 1". 
// 1.1. Select the element with an id of "sample1" using jQuery. 
// 1.2. Print the element itself on the console upon page refresh. 
// 1.3. 
// Print the content of the element on the console upon page refresh. Use jQuery 
// to select the content of the element

    // code
        // 1.1
        let jq = $("#sample1");
        // 1.2
            jq.on("click", function(){
                console.log(jq.html())
            }
            )



      