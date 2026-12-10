// RETURN STATEMENT
function greet(){
    return "Hello"
}

let result = greet();
console.log(result);

//Example
function calculateTotal(firstNo, secondNo){ 
    return firstNo * secondNo;
}

function calculateAverage(total){
    return total/2;
}

let myTotal = calculateTotal(10, 30);
let myAverage = calculateAverage(myTotal);

console.log(myAverage);