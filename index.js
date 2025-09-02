let gbtn = document.querySelector("#gbtn")
let screen = document.querySelector("#screen")
let range = document.querySelector("#range")
let rval = document.querySelector("#rval")
let cpl = document.querySelector("#cpl")
let sml = document.querySelector("#sml")
let num = document.querySelector("#num")
let chr = document.querySelector("#chr")



let caps = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
let smal = "abcdefghijklmnopqrstuvwxyz"
let nums = "0123456789"
let schr = "!@#$%^&*()_-=+"




rval.innerHTML = range.value
range.addEventListener("input", () => {
    rval.innerHTML = range.value
})

function check_validation(){
    let generatedpass = ''
    
    if (cpl.checked){
        generatedpass += caps
    }
    if(sml.checked){
        generatedpass += smal
        
    }
    if(num.checked){
        generatedpass += nums
    }
    if(chr.checked){
        generatedpass += schr
    }
    if(generatedpass.length == 0){
        alert("Please Select Any of the Fields")
        return ""
    }

    return generatedpass
}

function numgen(){
    let randnum = ''

    let pass = check_validation()
    let password = ''
    
    
    for(let i = 0 ; i < range.value ; i++){
        randnum = Math.floor(Math.random() * pass.length )
        password += pass[randnum]
    }

    return password
}


gbtn.addEventListener("click",(e) => {
    screen.value = numgen()
})
