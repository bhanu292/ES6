//object-oriented javascript

class Person{
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hi, I am ${this.name} and I am ${this.age} years old.`);
    }
}

const person = new Person("Bharat",24);
person.greet();



