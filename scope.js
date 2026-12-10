//GLOBAL SCOPE

//let schoolName = "Harry School";

//console.log(schoolName);

/*function displaySchoolName(){
    console.log(schoolName)

    let age = 20;
    console.log(age);
}

displaySchoolName(); */

//FUNCTION SCOPE

/*function displaySchoolName(){
    let teacherName = "Mr. Harry";
    console.log(teacherName);

   
}

 let age = 20;
    console.log(age);

displaySchoolName();*/

//VARIABLE SHADOWING
let myName = "Harry";

function displayMyName(){
    let myName = "John";
    console.log(myName);
}

displayMyName();
console.log(myName);