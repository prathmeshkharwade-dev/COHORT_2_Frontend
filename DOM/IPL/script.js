 let arr = [
    {   
        team:'RR',
        fullname: 'Rajasthan Royals',
        captain: 'Sanju Samson',
        primary : 'pink',
        secondary : 'blue',
        trophies: 1
    },
    {
        team:'CSK',
        fullname: 'Chennai Super Kings',
        captain: 'MS Dhoni',
        primary : 'yellow',
        secondary : 'blue',
        trophies: 5
    },
    {
        team:'MI',
        fullname: 'Mumbai Indians',         
        captain: 'Rohit Sharma',
        primary : 'blue',
        secondary : 'gold',
        trophies: 5 

    },
    {
        team:'RCB',
        fullname: 'Royal Challengers Bangalore',
        captain: 'virat Kohli',
        primary : 'red',
        secondary : 'green',
        trophies: 1
    },
    {
        team:'KKR',   
        fullname: 'Kolkata Knight Riders',
        captain: 'Shreyas Iyer',
        primary : 'purple',
        secondary : 'gold',
        trophies: 2
    },
    {
        team:'SRH',
        fullname: 'Sunrisers Hyderabad',    
        captain: 'Aiden Markram',
        primary : 'orange',
        secondary : 'black',
        trophies: 1 
    },
    {
        team:'DC',
        fullname: 'Delhi Capitals',
        captain: 'Rishabh Pant',
        primary : 'blue',
        secondary : 'red',
    },
    {
        team:'PBKS',
        fullname: 'Punjab Kings',
        captain: 'Shikhar Dhawan',
        primary : 'red',
        secondary : 'blue',
        truephies: 0
    },
    {
        team:'LSG',
        fullname: 'Lucknow Super Giants',
        captain: 'K L Rahul',   
        primary : 'purple',
        secondary : 'lite blue',
        trophies: 0

    },
    {
        team:'GG',
        fullname: 'Gujarat Titans',
        captain: 'Hardik Pandya',
        primary : 'blue',
        secondary : 'gold',
        trophies: 1
    },
  
]

let btn = document.querySelector('button')
let h1 = document.querySelector('h1')
let main= document.querySelector('main')

btn.addEventListener('click', function() {

   var winner = arr = Math.floor(Math.random()*arr.length)
    
   h1.innerHTML = winner.
   h1.innerHTML = winner.fullname + " | Captain: " + winner.captain + " | Trophies: " + winner.trophies
   h1.style.backgroundColor= winner.primary
   main.style.backgroundColor= winner.secondry

})
