let one = document.querySelector(".one");
let two = document.querySelector(".two");
let three = document.querySelector(".three");
let four = document.querySelector(".four");
let five = document.querySelector(".five");
let six = document.querySelector(".six");
let seven = document.querySelector(".seven");
let eight = document.querySelector(".eight");
let nine = document.querySelector(".nine");
let zero = document.querySelector(".zero");
let clear = document.querySelector(".clear");
let add = document.querySelector(".add");
let minus = document.querySelector(".minus");
let multiply = document.querySelector(".multiply");
let divide = document.querySelector(".divide");
let equal_to = document.querySelector(".equal-to");
let dot = document.querySelector(".dot");



let paragraph = document.querySelector(".paragraph")
calculate = 0;
one.addEventListener("click", function()
{
calculate =calculate + "1";
paragraph.textContent = calculate

})

two.addEventListener("click", function()
{
calculate = calculate + "2";
paragraph.textContent = calculate

})

three.addEventListener("click", function()
{
calculate = calculate + "3";
paragraph.textContent = calculate

})

four.addEventListener("click", function()
{
calculate = calculate + "4";
paragraph.textContent = calculate

})
five.addEventListener("click", function()
{
calculate =calculate +  "5";
paragraph.textContent = calculate

})
six.addEventListener("click", function()
{
calculate =calculate + "6";
paragraph.textContent = calculate

})
seven.addEventListener("click", function()
{
calculate =calculate + "7";
paragraph.textContent = calculate

})
eight.addEventListener("click", function()
{
calculate =calculate + "8";
paragraph.textContent = calculate

})

nine.addEventListener("click", function()
{
calculate = calculate + "9";
paragraph.textContent = calculate

})

zero.addEventListener("click", function()
{
calculate = calculate + "0";
paragraph.textContent = calculate

})

clear.addEventListener("click", function()
{
calculate = "";
paragraph.textContent = calculate

})

multiply.addEventListener("click", function()
{
calculate =calculate + "*";
paragraph.textContent = calculate

})

minus.addEventListener("click", function()
{
calculate = calculate + "-";
paragraph.textContent = calculate

})

divide.addEventListener("click", function()
{
calculate = calculate + "/";
paragraph.textContent = calculate

})

add.addEventListener("click", function()
{
calculate = calculate + "+";
paragraph.textContent = calculate

})

equal_to.addEventListener("click", function()
{
calculate = eval(calculate);
paragraph.textContent = calculate

})
dot.addEventListener("click", function()
{
calculate =calculate + ".";
paragraph.textContent = calculate

})
