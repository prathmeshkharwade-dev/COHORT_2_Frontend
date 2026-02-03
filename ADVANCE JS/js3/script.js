// let user = {
//     name:"prathamesh",
//     email:"CCSCDCefw",
//     login:function() {
//         console.log("logged in");
//     },
// };

// user.login();





// class user{
//     constructor(name, email){
//         this.name = name;
//         this.email = email;    
//     }
//     loggedIn() {
//             console.log("loggedin");   
//         };

// }

// let user1 = new user("pratham","p@p.com");
// let user2 = new user("am","p@padA.com");


// -------ccreate a product object that stores name and price and has a method hich return the final price ofter discount.

// let product = {
//     name:"cap",
//     price:999,
//     discountPrice: function(){
//         return this.price - 200; 
//     },
// };
// console.log(product.discountPrice());



// SECTION 2: Class AND Object********************************

//Create a car class with the following.
//brand
//speed
//a drive method that prints the car brand and speed

// ==>

// class car{
//     constructor(brand ,speed){
//         this.brand = brand;
//         this.speed = speed;
//     }

//     drive(){
//         return this.brand + "-" + this.speed;       
//     }
// }

// let car1 = new car("bmw",300)
// let car2 = new car("mustang",300)

// 6.	Answer this in your own words:
// If classes did not exist, how would you write this logic and what problems might occur when the project becomes large?

// ==>

    // let user1 = {
//     name:"prathamesh",
//     email:"CCSCDCefw",
//     login:function() {
//         console.log("logged in");
//     },
// };
// let user2 = {
//     name:"prathamesh",
//     email:"CCSCDCefw",
//     login:function() {
//         console.log("logged in");
//     },
// };
// let user3 = {
//     name:"prathamesh",
//     email:"CCSCDCefw",
//     login:function() {
//         console.log("logged in");
//     },
// };
// let user4 = {
//     name:"prathamesh",
//     email:"CCSCDCefw",
//     login:function() {
//         console.log("logged in");
//     },
// };
// let user5 = {
//     name:"prathamesh",
//     email:"CCSCDCefw",
//     login:function() {
//         console.log("logged in");
//     },
// };




// SECTION 3: Constructor and this keyword

// 	7.	Create a Student class whose constructor accepts name and roll number.

class student{
    constructor(name, rollNo){
        this.name = name;
        this.rollNo = rollNo;
    }
       introduce() {
       return this.name + " " + this.rollNo;
       }
}

 let st1 = new student("pratham",23);


// Add a method introduce that prints both values.
// 	8.	Inside the constructor, set values using this.
// Then try removing this and notice what error occurs and why.




// 	9.	Create an object with two methods:
// One method using a normal function
// One method using an arrow function
// Inside both, print this and observe the difference.
// The goal is to clearly understand how this works and when it changes.


// let obj = {
//      sayName: function(){
//         console.log(this); 
//      },
//      sayArroName: ()=>{
//         console.log(this);
//      }
// };

// obj.sayName();
// obj.sayArroName();



// ⸻

// SECTION 4: Constructor Functions and Prototypes
// 	10.	Create a User constructor function (do not use class syntax).
// 	11.	Add a login method in two ways:
// First, inside the constructor
// Then, move the method to the prototype   

// function user(){
//     this.name = "prathm";
// }
// user.prototype.loggrdin = function(){
//         console.log("loggedin");      
//     };

//  let an1 = new user();



// 	12.	Create two User objects and compare their login methods using equality.
// Explain why the result is true or false.

// The purpose here is to understand how prototypes help share behavior efficiently.


//  function user(val){
//     this.name = val ;
// }
// user.prototype.loggrdin = function(){
//         console.log("loggedin");      
//     };

//  let usr1 = new user("prathm");
//  let usr2 = new user("nikhil");


// ⸻


// SECTION 5: call, apply, bind
// 	13.	Create a function that prints this.name.

// function abc(){
//     console.log(this.name); 
// }

// let obj = {
//     name:"harsh",
// }

// abc.call(obj);




// 	14.	Create an object that contains a name property.

// Use call to run the function using the object
// Use apply to run the function using the object
// Use bind to create a new function and then call it

// 	15.	Borrow a method from one object and run it for another object using call.

// The goal is to understand how this can be manually controlled.
// Displaying Day 58 - Question Sheet 1.md.




// function abc(){
//     console.log(this.name); 
// }

// let obj = {
//     name:"harsh",
// }

// abc.call(obj);

//  abc.apply(obj);

//  abc.apply(obj , [1,2,3,4]);

//  let fnc = abc.bind(obj);
//  fnc()




