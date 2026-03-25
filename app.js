// Output: 293
const kelvin = 293;
// Output: 20
const celsius = kelvin - 273;
// Output: 68, while floor ensures a whole number
let fahrenheit = Math.floor(celsius * (9/5) + 32);
// Output: 6, while floor ensures a whole number
let newton = Math.floor(celsius * (33/100));
console.log(`The temperature is ` + fahrenheit + ` degrees Fahrenheit.`);
console.log(`The temperature is ` + celsius + ` degrees Celsius.`);
console.log(`The temperature is ` + newton + ` degrees Newton.`);
