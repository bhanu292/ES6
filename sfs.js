//normal function
function add(a,b) {
    return a + b;
}

//arrow function
const addArrow = (a , b)=> a + b;

console.log(addArrow(5 ,10));

//practice task 1

const greet = (name) => {
    console.log(`hello, ${name}!`);
};
greet("Bharat");

//practice task 2

const multiplyarrow = (a , b) => a * b;
console.log(multiplyarrow(4 , 5));

//practice task 3

const squarearrow = a => a * a;
console.log(squarearrow(5));

//practice task 4

const sayHi = () => "Hi There!";
console.log(sayHi());