var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
// Numbers , Strings , Booleans
var age = 28;
var firstName = 'John';
var isAdult = true;
console.log(age);
console.log(firstName);
console.log(isAdult);
// age = "Hello" // error when trying to assign new value
// Arrays
var scores = [90, 79, 100];
var students = ["John", "Jane", "Carlos"];
console.log(students);
// Tuple (fixed length)
// let user: [string , number , boolean , string] = ["John" , 25 , false , "Hello"]
// Any (avoid , but exists!)
var userName = "John Doe";
userName = 9;
// Functions
function sum(a, b) {
    return a + b;
}
console.log(sum(10, 9));
// Optional Parameter
function greet(name, age) {
    return age ? "Hello ".concat(name, " , you are ").concat(age) : "Hello ".concat(name);
}
console.log(greet("chebli"));
// Void Type
// Can be used to indicate a function doesn't return any value
function sayHello() {
    console.log('Hello');
}
// Objects
var car = {
    type: "Toyota",
    model: "Corolla",
    year: 2010
};
// car.type = 10
// Optional property
// const car: { type : string , year?:number } = {
//     type : "Toyota"
// }
// Enums : is a special class that represents a group of constants (string or numeric)
var statusCodes;
(function (statusCodes) {
    statusCodes[statusCodes["notFound"] = 404] = "notFound";
    statusCodes[statusCodes["success"] = 200] = "success";
    statusCodes[statusCodes["accepted"] = 202] = "accepted";
})(statusCodes || (statusCodes = {}));
var directions;
(function (directions) {
    directions[directions["North"] = 0] = "North";
    directions[directions["East"] = 1] = "East";
    directions[directions["South"] = 2] = "South";
    directions[directions["West"] = 3] = "West";
})(directions || (directions = {}));
var role;
(function (role) {
    role[role["ADMIN"] = 0] = "ADMIN";
    role[role["CUSTOMER"] = 1] = "CUSTOMER";
    role[role["USER"] = 2] = "USER";
})(role || (role = {}));
// const users : User[] = [
//     { }, { } ,
// ]
// Object following the interface
var user = {
    id: 1,
    name: 'John',
    email: 'jhon@gmail.com',
    age: 20,
    isAdmin: true
};
var user2 = {
    id: 1,
    name: 'Jane',
    email: 'jane@gmail.com',
    age: 20,
    isAdmin: false
};
var firstComment = {
    id: 1,
    text: 'First Comment!',
    author: 'Sara'
};
console.log(firstComment);
var posts = [
    {
        id: 1,
        title: 'Learning TS',
        content: 'TypeScript makes JavaScript Safer !',
        comments: [
            {
                id: 1, text: 'Great Post !', author: "Sara"
            }
        ]
    },
    {
        id: 2,
        title: 'Learning TS',
        content: 'TypeScript makes JavaScript Safer !',
        comments: [
            {
                id: 1, text: 'Great Post !', author: "Sara"
            }
        ]
    }
];
//  2 - Generics : Placeholders for types / instead of writing the same class/function multiple times
//                    for different types we can use <T>
// Without generics
function identityStr(value) {
    return value;
}
function identityNum(value) {
    return value;
}
// With generics
function identity(value) {
    return value;
}
console.log(identity("Hello"));
// 3 - Classes TypeScript : is a blueprint for creating objects 
//     it can contain properties (data) , methods (functions)
var Person = /** @class */ (function () {
    function Person(name, age) {
        this.name = name;
        this.age = age;
    }
    Person.prototype.greet = function () {
        return "Hi , I'm ".concat(this.name, " , ").concat(this.age, " years old");
    };
    return Person;
}());
var firstPerson = new Person("Sara", 30);
console.log(firstPerson.greet());
var BankAccount = /** @class */ (function () {
    function BankAccount() {
        this.balance = 0;
    }
    BankAccount.prototype.deposit = function (amount) {
        this.balance += amount;
    };
    BankAccount.prototype.getBalance = function () {
        return this.balance;
    };
    return BankAccount;
}());
var account = new BankAccount();
account.deposit(100);
console.log(account.balance);
// - Access
// private : only inside the class
// public : Default : accessible everywhere
// protected : inside the class + subclasses
// - Inheritance 
var Animal = /** @class */ (function () {
    function Animal() {
    }
    Animal.prototype.move = function () {
        console.log('Moving..');
    };
    return Animal;
}());
var Dog = /** @class */ (function (_super) {
    __extends(Dog, _super);
    function Dog() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Dog.prototype.bark = function () {
        console.log('WOOF!');
    };
    return Dog;
}(Animal));
var dog = new Dog();
dog.move();
dog.bark();
