// //Classes

// class aCar{
//     constructor(brand){
//         console.log("creating new object");
//         this.brand=brand;
//     }
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }

// }

// // for declaring a new object
// let fortuner=new aCar("fortuner");
// console.log(fortuner);
// let bmw=new aCar("bmw");
// console.log(bmw);




// //Inheritance 
// class Parent{
//     hello(){
//         console.log("hello");
//     }
// }

// class Child extends Parent{}

// let obj=new Child();

// //If Child & Parent have same method, child’s method will be used. [Method Overriding]




// //Super Keyword
// class Person{
//     constructor(name){
//         console.log("Enter Parent Constructor");
//         this.species="homo species";
//         this.name=name;
//         console.log("Exit Parent Constructor");
//     }
//     eat(){
//         console.log("eating");
//     }
// }

// class Engineer extends Person{
//     constructor(name){
//         console.log("Enter Child Constructor");
//         // super(name);//to invoke parent class constructor.
//         this.name=name;
//         console.log("Exit Child Constructor");
//     }
//     work(){
//             super.eat();
//             console.log("work");
//         }
// }

// let obj=new Engineer("chemical engg");



//Error Handeling 
let a=5;
let b=4;
console.log(a+b);
try{
    console.log(a+c);//error
}
catch(err){
    console.log(err);
}
console.log(a*b);
console.log(a+b);
console.log(a+b);
console.log(a+b);
console.log(a+b);