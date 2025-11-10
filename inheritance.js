//extends and super

class Person{
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    greet() {
        console.log(`Hi, I am ${this.name} and I am ${this.age} years old.`);
    }
}

const person = new Person("Bhanu",22);
person.greet();
class Student extends Person {
    constructor(name, age, course) {
        super(name, age);
        this.course = course;
    }

    study() {
        console.log(`${this.name} studies ${this.course}.`);
    }
}

const s1 = new Student("Bharat",24,"javascript");
s1.greet();
s1.study();