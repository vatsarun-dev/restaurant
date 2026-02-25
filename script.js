let all=document.querySelector(".container2 .btn #all")
let veg=document.querySelector(".container2 .btn #veg")
let non=document.querySelector(".container2 .btn #non")
let aItems=document.querySelector(".container2 .all")
let vegs=document.querySelector(".container2 .veg")
let nonVeg=document.querySelector(".container2 .nonVeg")
let nav=document.querySelector("nav")
let btn=document.querySelectorAll(".container2 .all .aitems button")
let btn2=document.querySelectorAll(".container2 .veg .aitems button")
let btn3=document.querySelectorAll(".container2 .nonVeg .aitems button")
let click=true
let body=document.body

veg.addEventListener("click",()=>{
    aItems.style.display="none"
    vegs.style.display="flex"
    nonVeg.style.display="none"
})


all.addEventListener("click",()=>{
    aItems.style.display="flex"
    vegs.style.display="none"
    nonVeg.style.display="none"
})


non.addEventListener("click",()=>{
    aItems.style.display="none"
    vegs.style.display="none"
    nonVeg.style.display="flex"
})

btn.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        const isAdded = btn.innerHTML.trim() === "Added"
        btn.innerHTML = isAdded ? "Add item" : "Added"
        btn.style.color = isAdded ? "black" : "green"
    })
})


btn2.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
        const isAdded = btn.innerHTML.trim() === "Added"
        btn.innerHTML = isAdded ? "Add item" : "Added"
        btn.style.color = isAdded ? "black" : "green"
    })
})
btn3.forEach((btn)=>{
    btn.addEventListener("click",(e)=>{
       const isAdded = btn.innerHTML.trim() === "Added"
        btn.innerHTML = isAdded ? "Add item" : "Added"
        btn.style.color = isAdded ? "black" : "green"
    })
})


body.addEventListener("wheel",(e)=>{
    if(e.deltaY>0){
        nav.style.transform="translateY(-100%)"
    }
    else{
        nav.style.transform="translateY(0%)"
    }
})

