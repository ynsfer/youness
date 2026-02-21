

const rounds = document.querySelectorAll(".round")
const btns = document.querySelectorAll(".button")
const line = document.querySelectorAll(".line-container")
const next = document.querySelectorAll(".next")
const prev = document.querySelectorAll(".prev")

let currentActive=1;

next.forEach(button  =>{
    button.addEventListener("click",function () {
        currentActive++
        
    })
})

prev.forEach(button  =>{
    button.addEventListener("click",function () {
        currentActive--
        
    })
})