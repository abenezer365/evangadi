function makeLine(length) {
    var line = "";
    for (let l = 1; l <= length; l++) {
      line += "* ";
    }
    return line + "\n";
  }
  
  function buildTriangle(width) {
    let triangle = "";
    for (let i = 1; i <= width; i++) {
      triangle += makeLine(i);
    }
    return triangle;
  }
  
  // Test the function
  console.log(buildTriangle(4));
  