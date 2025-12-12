//1. Створення класу та об'єкта:



class Person{
    constructor(name, age){
        this._name = name,
        this._age = age
    }
    sayHello(){
        console.log(`Привет, ${this._name}`);
    }
}

let persona = new Person('John', 30);
console.log(persona);


//2. Методи класу:

persona.sayHello();


//3. Наслідування:

class Student extends Person{
     constructor(name, age, student){
        super(name, age); 
        this._student = student
     }
     study(){
        console.log(`Меня зовут  ${this._name}, мне ${this._age} лет. Я учу ${this._student}`);
     }
}

let studen = new Student("Nikolai", 18, "JS-CLASS");


console.log(studen);


studen.study();