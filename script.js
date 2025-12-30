const btns = document.querySelectorAll(".btn");
const input = document.getElementById("display");
const operatorBtn = document.querySelectorAll(".operator");
const equal = document.querySelector(".equal");
const clear = document.querySelector(".clear");
const del = document.querySelector(".del");


btns.forEach(btn => {
    btn.addEventListener("click",() => {
        let val = input.value += btn.value
        console.log(val);
    })
})

operatorBtn.forEach(btn => {
    btn.addEventListener("click" ,() => {
        let val = input.value += btn.value
    })
})

equal.addEventListener("click", function(){
    let val = input.value = eval(input.value)
    console.log(val);
});

clear.addEventListener("click", () => {
    let val = input.value = " "
})

del.addEventListener("click", () => {
    let val = input.value = input.value.toString().slice(0,-1)
    console.log("clicked");
    
})
