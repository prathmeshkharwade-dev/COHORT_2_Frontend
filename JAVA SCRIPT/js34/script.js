//  let  age = prompt("user age");


// if(age === null){
//     console.error("you cancled");
// }
// else{
//     if(age.trim() === ""){
//         console.error("please write something...");
//     }
//     else{
//         Number(age);
//         if(isNaN(age)){
//             console.error("p;ease enter  number....");
//         }
//         else{
//             if(age < 0) console.error("aamnya age");
//             else if (age >= 18) console.log("you can vote") ;
//             else console.log("you can vote";)    
//         }
        
//     }
// }


// multiplication table for 5


// for (let i =1; i <=10; i++) {
//     console.log(`5 x ${i} = ${5*i}`);
// }


// let count = 0;

// for(let i=1; i<=15; i++){
//     if(i>8){
//     count++;
//     console.log(i);
//     }
// }
// console.log(`total count is ${count} count`);



//  ask user for passord and print acess status :::::


// let password = "prathmesh";

// let pass = prompt("password bataio");

// if (pass === null) {
//     console.error("you cancelled it ");
// }
// else{
//     if(pass.trim() === password){
//         console.log("matched");
//     } else {
//         console.log("not match");
//     }
// }


// allo  3 attempts to enter  correct  password :::::::::::

// let attempts = 0;
// let opened = false;
// let pass = "prathmesh";

// let password = prompt("enter your password");
// attempts++;

// if(password === pass ) opened = true;

// while(password !== pass ) {
//     if(attempts === 3){
//         console.error("you are blocked");
//         break;
//     }
//     password = prompt("enter your password");
//     if(password === pass ) opened = true;
//     attempts++;
// }

// if (opened === true) {
//     console.log("welcome to the system");
// }


// let word = prompt ("word bolo");
// let counter=0;

// while (word !== "stop") {
//     if (word === "yes") counter++;
//     word = prompt ("word bolo");
// }
// console.log(`you said yes ${counter} times`);


// 

// for (let i =1 ; i<=50; i++) {
//     if(i%7 === 0) {
//         console.log(i);

//     }
// }


// let sum =0;
// for(let i =1; i<=30; i++) { 
//     if(i%2 !== 0) {
//         sum = sum + i;
//     }
// }
// console.log(`sum of odd numbers is ${sum}`);



// let num = +prompt("enter a number");
// num = Number(num);

// while(num%2 !== 0)     {
//     num = +prompt("enter a number");
//     num = Number(num);
// }

// let start = +prompt("start ");
// let end = +prompt("end ");

// if(start>end) console.error("invalid range");

// for(let i=start; i<=end; i++) {
//     console.log(i);
// }
    

// let counter =0;
// for(let i=1; i<=20; i++) {
//     if(counter === 3 ) break;
//     if(i%2 !==0) {
//         console.log(i);
//         counter++;
//     }
// }


