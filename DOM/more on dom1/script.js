//  var btn = document.querySelector('button')

//  btn.addEventListener('click',function(){
//     var h1 = document.createElement('h1')

//     h1.innerHTML= 'hello from js'
//     console.log(h1);
//  })


// var h1 = document.createElement('h1')

//  h1.innerHTML= 'hello from js'

//  var main = document.querySelector('main')
//     main.appendChild(h1)


// var btn = document.createElement('h2')

// btn.innerHTML = 'Download'

// btn.style.color = 'red'

// var main = document.querySelector('main')
// main.appendChild(btn)

// #########################

var btn = document.querySelector('button')
var main = document.querySelector('main')

btn.addEventListener('click',function(){
    var div  = document.createElement('div')
    div.style.height = '50px'
    div.style.width = '50px'
    div.style.position = 'absolute'
    div.style.backgroundColor = 'red'
    
   main.appendChild(div)
})