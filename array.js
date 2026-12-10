
//ARRAYS
const students = ['Harry', 'Bob', 'Esther', 'Aisha'];


//MODIFYING ARRAYS
students[4] = 'John';

console.log(students);


//ARRAY OPERATIONS
students.push('Mary'); //adds to the end of the array
console.log(students);

students.pop(); //removes the last element of the array
console.log(students);

students.unshift('Luke'); //adds to the beginning of the array
console.log(students);

students.shift(); //removes the first element of the array
console.log(students);

console.log(students.includes ('Bob')); //checks if the array includes the selected element 
console.log(students.includes ('Favor')); //checks if the array includes the selected element 

students.splice(2, 3); //removes the selected element of the array
console.log(students);

console.log(students.indexOf('Harry')); //returns the index of the selected element