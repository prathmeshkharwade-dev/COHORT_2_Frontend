// var h1 = document.querySelector("h1");
// var btn = document.querySelector("button");


// btn.addEventListener("click", function() {
//     h1.innerHTML = "i am good at coding ";
//     h1.style.color = "red";
//     h1.style.fontSize = '50px';
// })



var inc = document.querySelector("#inc");
var dec = document.querySelector("#dec");
var h2 = document.querySelector("h2");

var a=0

inc.addEventListener("click", function() {
    a++
    h2.innerHTML = a
})
dec.addEventListener("click", function() {
    a--
    h2.innerHTML = a
})

