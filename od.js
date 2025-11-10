//object destructing

const user = {name: "Bharat",age: 24};
const {name,age} = user;
console.log(name);
console.log(age);

//practice task 1

const user1 = ["Bharat","bharat123tiwari123@gmail.com"];
const [username,email] =user1;
console.log(`username: ${username}  email: ${email}`);

//practice task 2

const person = {name:"Bharat"};
const { name1, age1 = 25 } =person;
console.log(`Name: ${name}, Age: ${age}`);