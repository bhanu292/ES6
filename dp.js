//give function parameters default values.

function greet(name = "guest") {
    console.log(`Hello, ${name}!`);
}

greet();
greet("Bharat");

//practice task 1

function welcome(name = "Guest") {
    console.log(`Hello ${name}!`);
}
welcome("Bharat");
welcome();

//practice task 2

function add(a , b = 0) {
    return a + b;
}
console.log(add(3 , 5));
console.log(add(4));


//practice task 3

function createuser(name , age = 18 ,country = "India") {
    console.log(`Name: ${name}, Age: ${age} , Country: ${country}`);
}
createuser("Bharat");