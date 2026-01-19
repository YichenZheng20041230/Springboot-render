// var n = window.prompt("name?", "Dad")
// console.log("Fuck" + n)

// for(var i = 0; i < 10; i++){
//     console.log(i)
// }
// console.log(i) // print 10

// objects

var person = {
    name: "Dad",
    address: {
        Num: "888",
        street: "8"
    },
    speak: function(words){
        console.log(words)
    }
}

//functions

// var a = 9

// function myfunc(){
//     console.log(a)
// }

// var myfunc2 = function(){

// }

// callbacks function: a function has used for a context of another function

// function asc(a, b) // you want to get the correct order using the console in the webpage, and you use asc for a contecxt with the function sort()
// {
//     return a-b
// }
// var i = 0
// var inter = window.setInterval(function(){
//     console.log(i)
//      i++
// }, 2000)

person.speak("Hello")

window.addEventListener( , processkey)
function processkey(evt){
    console.log(evt.key)
}

var button = document.querySelector()
button = addEventListener( , function(evt){
    evt = preventdefault()
    var text = document.getElementById().value
    document.getElementsByTagName().innerHTML = text
})