// Numbers , Strings , Booleans
let age: number = 28
let firstName: string = 'John'
let isAdult: boolean = true
console.log(age)
console.log(firstName)
console.log(isAdult)
// age = "Hello" // error when trying to assign new value

// Arrays
let scores: number[] = [90 , 79 , 100]
let students: string[] = ["John" ,"Jane" ,"Carlos"]

console.log(students)

// Tuple (fixed length)

// let user: [string , number , boolean , string] = ["John" , 25 , false , "Hello"]

// Any (avoid , but exists!)

let userName:any = "John Doe"
userName=9


// Functions

function sum( a: number, b:number ): number {
    return a + b
}

console.log(sum(10 , 9))

// Optional Parameter

function greet(name:string , age?: number): string{
    return age ? `Hello ${name} , you are ${age}` : `Hello ${name}`
}

console.log(greet("chebli"))

// Void Type

// Can be used to indicate a function doesn't return any value

function sayHello(): void {
    console.log('Hello')
}







// Objects

const car : { type : string , model : string , year : number } = {
    type : "Toyota",
    model : "Corolla",
    year : 2010
}

// car.type = 10

// Optional property

// const car: { type : string , year?:number } = {
//     type : "Toyota"
// }

// Enums : is a special class that represents a group of constants (string or numeric)


enum statusCodes {
    notFound = 404,
    success= 200,
    accepted= 202
}

enum directions {
    'North',
    'East',
    'South',
    'West'
}

enum role {
    'ADMIN',
    'CUSTOMER',
    'USER'
}

// TypeScript OOP

// 1 - Interfaces : to define the shape of an object (what properties and methods it must have)

// Create Interface

// Problem Object with many properties
// const user: { id : number , email: string , name :string , age : number , isAdmin : boolean } = {
//     id :1,
//     email :'user@gmail.com',
//     name:'John Doe',
//     age: 19,
//     isAdmin : false
// }

interface User {
    id : number,
    name :string,
    email :string,
    age :number,
    isAdmin ?:boolean // optional property
}

// const users : User[] = [
//     { }, { } ,
// ]



// Object following the interface

const user : User = {
    id : 1,
    name : 'John',
    email : 'jhon@gmail.com',
    age : 20,
    isAdmin : true
}

const user2 : User = {
    id : 1,
    name : 'Jane',
    email : 'jane@gmail.com',
    age : 20,
    isAdmin : false
}

// Example of Posts & Comments Interface

interface MyComment {
    id : number,
    text : string,
    author : string
}
const firstComment : MyComment = {
    id : 1,
    text :'First Comment!',
    author :'Sara'
}
console.log(firstComment)



interface Post {
    id : number,
    title : string,
    content : string,
    comments : MyComment[] // nested array of objects
}

const posts:Post[] = [
    {
        id : 1 ,
         title : 'Learning TS' ,
          content : 'TypeScript makes JavaScript Safer !' ,
           comments : [
                        {
                            id : 1 , text : 'Great Post !' , author: "Sara"
                        }
                    ]
    },
    {
        id : 2 ,
         title : 'Learning TS' ,
          content : 'TypeScript makes JavaScript Safer !' ,
           comments : [
                        {
                            id : 1 , text : 'Great Post !' , author: "Sara"
                        }
                    ]
    }
]

//  2 - Generics : Placeholders for types / instead of writing the same class/function multiple times
//                    for different types we can use <T>


// Without generics

function identityStr(value : string) :string{
    return value
}

function identityNum(value : number) :number{
    return value
}

// With generics

function identity<T>(value : T) : T{
    return value
}

console.log(identity<string>("Hello"))


// 3 - Classes TypeScript : is a blueprint for creating objects 
                      //     it can contain properties (data) , methods (functions)


    class Person {
        name : string
        age : number

        constructor(name : string , age : number){
            this.name = name
            this.age = age
        }
        greet() : string {
            return `Hi , I'm ${this.name} , ${this.age} years old`
        }
    }

    const firstPerson = new Person("Sara" , 30)
    console.log(firstPerson.greet())


    class BankAccount {
       balance : number = 0

        deposit(amount : number) {
            this.balance += amount
        }

        getBalance():number {
            return this.balance
        }
    }
    const account = new BankAccount()
    account.deposit(100)
    console.log(account.balance)

    // - Access
    // private : only inside the class
    // public : Default : accessible everywhere
    // protected : inside the class + subclasses


    // - Inheritance 

    class Animal {
        move(){
            console.log('Moving..')
        }
    }

    class Dog extends Animal {
        bark(){
            console.log('WOOF!')
        }
    }

    const dog = new Dog()
    dog.move()
    dog.bark()