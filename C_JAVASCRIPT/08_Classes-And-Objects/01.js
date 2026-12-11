//PROTOTYPE CONCEPT


// const student = {
// fullName:"Pyush Karalia",
// marks:81,
// printMarks:function (){
//     console.log("marks = ",this.marks);//(this.marks -> student.marks)
// },
// //or 
// /*printMarks(){
//     console.log("marks = ",this.marks);//(this.marks -> student.marks)
// }
// */
// };




// //a prototype is an internal object from which other objects inherit properties and methods
// // We can set prototype using __proto__

// const employee={
//     calcTax(){console.log("tax is 10%");
//     }
// };
// //lets assume a employee joined.

// const karanArjun={
//     salary:2000000
// }
// karanArjun.__proto__=employee;
// //now on console we can do karanArjun.calcTax() ->means we have created a prototype.





//*If object & prototype have same method, object’s method will be used.
//for eg

const employee={
    calcTax(){console.log("tax is 10%");
    }
};
const karanArjun={
    salary:2000000,
    calcTax(){console.log("tax is 20%");//this will be shown on the console.
    }
}
karanArjun.__proto__=employee;


