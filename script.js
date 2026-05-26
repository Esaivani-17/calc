let display =
document.getElementById("display");

let history =
document.getElementById("history");

function add(value){

display.value+=value;

}

function clearDisplay(){

display.value="";

}

function deleteOne(){

display.value=
display.value.slice(0,-1);

}

function calculate(){

try{

let expression=display.value;

let result=eval(expression);

history.innerHTML+=
expression+
" = "+
result+
"<br>";

display.value=result;

}

catch{

display.value="Error";

}

}

function square(){

display.value=
Math.pow(
Number(display.value),
2
);

}

function root(){

display.value=
Math.sqrt(
Number(display.value)
);

}

function sin(){

display.value=
Math.sin(
Number(display.value)
);

}

function cos(){

display.value=
Math.cos(
Number(display.value)
);

}

function tan(){

display.value=
Math.tan(
Number(display.value)
);

}

function log(){

display.value=
Math.log10(
Number(display.value)
);

}

function clearHistory(){

history.innerHTML="";

}

function toggleTheme(){

document.body
.classList.toggle("dark");

}

document.addEventListener(
"keydown",

function(e){

let key=e.key;

if(
"0123456789+-*/.%()"
.includes(key)
){

display.value+=key;

}

else if(
key==="Enter"
){

calculate();

}

else if(
key==="Backspace"
){

deleteOne();

}

}

);

setInterval(function(){

document
.getElementById("clock")
.innerHTML=

new Date()
.toLocaleString();

},1000);