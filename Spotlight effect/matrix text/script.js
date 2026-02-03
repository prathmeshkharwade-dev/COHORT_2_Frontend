const para = document.querySelector("p")
const text = para.innerText
const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

let iteration = 0

para.addEventListener("mouseenter", () => {

    setInterval(() => {
      const str = text.split('').map((char,index) => {
         if (index < iteration){
            return char 
         }
        return characters.split("")[Math.floor(Math.random() * 53)]
      }).join("")
        para.innerText = str

        iteration += 0.5

        // console.log(iteration);  
     },20)
   
})
