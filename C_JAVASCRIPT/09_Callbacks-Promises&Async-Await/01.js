// //Synchronous
// //Synchronous means the code runs in a particular sequence of instructions given in the program. Each instruction waits for the previous instruction to complete its execution.


// //Asynchronous
// //Due to synchronous programming, sometimes imp instructions get blocked due to some previous instructions, which causes a delay in the UI. Asynchronous code execution allows to execute next instructions immediately and doesn't block the flow.example below->
// console.log("one");
// console.log("two");

// //setTimeout(function,time_in_milliseconds)->can delay thr time of execution of that function.
// setTimeout(()=>{
// console.log("hello");
// },2000);

// console.log("three");
// console.log("four");




// //CallBacks
// function sum(a,b){
//     console.log(a+b);
// }

// function calculator(a,b,sumCallback){
//     sumCallback(a,b);
// }
// calculator(2,4,sum);





// function getData(dataId,getNextData){
//     setTimeout(() => {
//         console.log("data = ",dataId);
//         if(getNextData){
//             getNextData();
//         }
//     }, 2000);
// }

// //Callback Hell -> Nested callbacks stacked below one another forming a pyramid structure.(Pyramid of Doom)
// getData(1,()=>{
//     getData(2,()=>{
//         getData(3,()=>{
//             getData(4);
//         });
//     });
// })

// //This style of programming becomes difficult to understand & manage.
// //Solution->Promises





//Promises
//Three states->
//1
// //pending state
// let promise=new Promise((resolve,reject)=>{
//     console.log("Promise");
// })


//2
// //fulfilled state
// let promise=new Promise((resolve,reject)=>{
//     resolve("Success");
// })


//3
//rejected state
// let promise=new Promise((resolve,reject)=>{
//     reject("Some error Occured");
// })



// function getData(dataId,getNextData){
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//         console.log("data = ",dataId);
//         resolve("success");
//         if(getNextData){
//             getNextData();
//         }
//     }, 5000);
//     });
// }

// //now do this in console
// //let result =getData(123);
// //then check the rresult before 5 seconds of the settimeout it will show pending then after 5 seconds it will show success , which mean it kept out promise.











//Practical Use.

// const getPromise=()=>{
//     return new Promise((resolve,reject)=>{
//         console.log("I am a Promise");
//         // resolve("success");
//         reject("error");
//     });
// };

// let x=getPromise();
// x.then((res)=>{
//     console.log("promise fulfilled",res);//this will only run when the promise is resolved.
// });
// //if rejected then.
// x.catch((err)=>{
//     console.log("rejected",err);
// });




// // callback hell in a good way through promises.
// function asyncFunc1(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data1");
//             resolve("success");
//         },4000)
//     });
// }

// function asyncFunc2(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("data2");
//             resolve("success");
//         },4000)
//     });
// }

// console.log("fetching data1....");
// asyncFunc1().then((res)=>{
//     console.log("fetching data2....");
//     asyncFunc2().then((res)=>{});
// });




/*
//Now doing the old callback hell example shown below
function getData(dataId){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
        console.log("data",dataId);
        resolve("success");
    }, 3000);
    });
}

//new method.
// console.log("fetching data1....");
// getData(1).then((res)=>{
// console.log("fetching data2....");
// getData(2).then((res)=>{
//  console.log(res);
// });
// })
//writing the upper code in different way and its called promise chaining.
console.log("fetching data1....");
getData(1).then((res)=>{
    console.log("fetching data2....");
    return getData(2);
})
.then((res)=>{
    console.log("fetching data3....");
    return getData(3);
})
.then((res)=>{
    console.log(res);
})
*/

//this promise way is cleaner than callback hell but its still complicated , so to resolve even this we have Async-Await.


//Async-Await.
//async function always returns a promise.
//async function myFunc( ) { .... }
//await pauses the execution of its surrounding async function until the promise is settled.

// //basic example
// function api(){
//     return new Promise((resolve,reject)=>{
//         setTimeout(()=>{
//             console.log("weather data");
//             resolve(200);
//         },2000);
//     });
// }

// async function getWeatherData(){
//     await api();
//     await api();
// }


//now again that old callback hell example

function getData(dataId){
    return new Promise((resolve,reject)=>{
        setTimeout(() => {
        console.log("data",dataId);
        resolve("success");
    }, 3000);
    });
}
async function getAllData(){
    console.log("fetching data1....");
    await getData(1);
    console.log("fetching data2....");
    await getData(2);
    console.log("fetching data3....");
    await getData(3);
    console.log("fetching data4....");
    await getData(4);
    console.log("fetching data5....");
}
// now here we notice one thing that async await is a good method but its done in a function so we have to call it once.
//To resolve this there's a way of writting a function which get called itself and that method is called IIFE (Immediately Invoked Function Expression).And this can only be used once , for second time u have to copy paste again.

(async function (){
    console.log("fetching data1....");
    await getData(1);
    console.log("fetching data2....");
    await getData(2);
    console.log("fetching data3....");
    await getData(3);
    console.log("fetching data4....");
    await getData(4);
    console.log("fetching data5....");
})();//this is the way.