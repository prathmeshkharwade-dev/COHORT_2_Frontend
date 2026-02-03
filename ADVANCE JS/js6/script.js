// _______________FETCH

// fetch(`https://randomuser.me/api/`)
// .then(function(notReadableData){
//    return notReadableData.json();
// })

// .then(function (asliData){
//     console.log(asliData.results[0].name.first); 
// });

// fetch('https://randomuser.me/api/')
// .then((raw) => raw.json())
// .then((data) =>{
//     console.log(data.results[0].name.first);
// })
// .catch((err) =>{
//     console.log(err);  
// });



//async await_________________.

// async function abc(){
//    let raw =  await fetch('https://randomuser.me/api/')
//    let data = await raw.json();
//    console.log(data);
// }
// abc();


// let prm = new Promise((resolve , reject) => {
//     setTimeout(() => {
//         resolve();
//     },3000);
// });


