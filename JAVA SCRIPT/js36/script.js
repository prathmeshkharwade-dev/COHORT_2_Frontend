
// let counter = 0;

// for(let i = 1; i <=20; i++) {
//     if(counter === 3) break;
//     if(i % 2  !== 0) {
//         console.log(i);
//         counter++;
//     }
// }
    
//######


// let count = 0;
// for( let i=1 ; i<=5; i++) {
//     let num = +prompt ("Enter a number:");
//     if (num >=0)  count++;
// }
// console.log(`You entered ${count} positive numbers`);


//#######

// let balance = 1000;
// let flag = false;

// let counter=0;
// while(balance>0 && counter !== 3) { 
//     let withdraw = +prompt("Enter amount to withdraw:");
//     counter++;
//     if(withdraw <= balance) balance -= withdraw;
//     else {flag = true; break;

//     }
// }
//    if(flag === true){
//      console.log("Insufficient balance");
//    }
//    console.log(`Your remaining balance is ${balance}`);

//#########

// use ret parameter to  make a function  that adds unlimited numbers

// function addUnlimited(...nums){
//     let sum = 0;
//     nums.forEach(function(val) {
//         sum = sum+val;
//     });
//         console.log(sum);
//     }
// addUnlimited(1,2,3,4,5,6,7,8,9,10);

// 2 method

// function addUnlimited(...nums){
//     let sum = 0;
//     for(let i=0; i<nums.length; i++){
//         sum=sum+nums[i];

//     }
// }
// addUnlimited(1,2,3,4,5,6,7,8,9,10);

// 3 method

// function addUnlimited(...nums){
//     let ans = nums.reduce(function (acc , val){
//         return acc + val;
//     }, 0);
//     console.log(ans);
// }
// addUnlimited(1,2,3,4,5,6);

//create nIFFE that prints "I run instantly!".

// (function (){
//     console.log("I run instantly!");
// })();


// ***** make  nested function here the inner one print a variable from the outer one.

// function parant (){
//     let a =12;
//     function child (){
//         console.log(a);
//     }
//     child();
// }
// parant();



///****  creat a arr of 5 fruits . Add one at the end and one at the beginning .

// let arr  = ["apple", "banana", "mango", "orange", "grape"];
// arr.push("kivi"); 
// arr.unshift("strawberry");

//
// ***** use  for loop ton print all elements of an arr;

// let arr= [1,2,3,4,5];
//  for (let i=0; i< arr.length; i++){
//     console.log(arr[i]);
//  }


// ***** crerat an obj 3 persons with key name  age  and city and print each keys value.


// let obj = {
//     name: "prathmesh",
//     age: 22,
//     city: "pune"
// };

// for (let key in obj){
//     console.log(obj[key]);
// }


//** *  use setTimeout() to  log  Time's up! after 2 seconds.


// setTimeout(function (){
//     console.log("Time's up!");
// }, 2000);


//*** write a higher -order function run Time(fn) that takes another function and execude it two times 

// function runTime(fn){
//     fn();
//     fn();
// }
//    runTime(function (){
//     console.log("Hello");
//    });

///*** create one pure function that always returns the same output for given input , and one impure function using a global variable .

// function pure(a,b){
//     console.log(a+b);
// }
// let global = 0;
// function impure(a){
// global++;
// console.log(a+global);  
// }

// impure(2);
// impure(2);



//******** write a function that  use object destructuring inside  parmaters to  extract and print name and age .

// function abcd({name,age}){
//     console.log(name, age);
// }
// abcd({name: "prathmesh", age: 22});

//@@ day 40 // 

// 1---

// 2---

// let arr = [1,2,3,4,5];
// let newarr = arr.map(function(val){
//    return val*val;
// });
// console.log(newarr);

// 3---

// let arr = [1,2,3,4,5,6,7,8,9,10];
// let newarr = arr.filter(function(val){
//     return val % 2 !==0;
// });
// console.log(arr);


// 4---

// let salary = [1000 , 2000 , 3000];
// let ans = salary.reduce(function (acc , val){
//     return acc + val;
// }, 0);

//5---

// let names = ["Alice", "Bob", "Charlie"];

// let ans = names.every(function(val){
//     return val.length > 3;
// });

///6---

// let user= {
//     name: "Alice", 
//     age: 25,
//     email:"jbFESJB.k"
// };

// Object.freeze(user);
// user.age = 30;

/// 7---

// let obj = {
//     user: {
//         name: "Alice",
//         address: {
//         city : "Wonderland",
//         },

//     },
// };  

// let {city} = obj.user.address;


