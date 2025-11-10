//expands array or objects
//expand array or objects.

const arr1 = [1,2];
const arr2 = [3,4];
const combined = [...arr1, ...arr2];
console.log(combined);

//practice task 1
const arra =[1,2];
const arrb =[3,4];
const combine =[...arra,...arrb];
console.log(combine);

//practice task 2
const person = {name: "Bharat", age: 24 };
const personcopy = {...person,country: "India"};

console.log(personcopy);