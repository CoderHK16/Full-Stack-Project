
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

students.slice(1,3); //returns a new array with the selected elements
console.log(students);