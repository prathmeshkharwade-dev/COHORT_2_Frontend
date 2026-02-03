// var goku = document.querySelector('img')
// var msg = document.querySelector('h2 span')
// var body = document.body

// goku.addEventListener('mouseenter', function(){
//     msg.innerHTML = 'go away '
//     body.style.backgroundColor='red'
// })
// goku.addEventListener('mouseleave', function(){
//    msg.innerHTML = 'good boi'
//     body.style.backgroundColor='blue'
// })

var main = document.querySelector('#main')
var cursor = document.querySelector('#cursor')

main.addEventListener('mousemove',function(dets){
    
    cursor.style.left = dets.x + 'px'
    cursor.style.top = dets.y + 'px'
    
})