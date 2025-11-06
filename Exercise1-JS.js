// TODO: Create a function called ‘multiply’ that will take in 3 parameter and multiply all 3 numbers together. Note: The argument passed must NOT be the same number.
function multiply(number1, number2, number3) {
    return number1 * number2 * number3;
}
const product = multiply(4, 5, 6);
console.log(product);

// TODO: Create a function expression called ‘convertToSeconds’ that takes in a number of minutes as an argument and returns the amount in seconds. ***Do not use a console.log() inside of the function***

let minutes = 15

function convertToSeconds(minutes) {
    return minutes * 60
}
console.log(convertToSeconds(minutes));

// TODO: Create a function called fahrenheitToCelsius that takes the temperature as an parameter and returns the equivalent temperature in Celsius. ***Do not use a console.log() inside of the function***
let temperature = 95
function fahrenheitToCelsius(temperature) {
    return (temperature - 32) / 1.8
}
console.log(fahrenheitToCelsius(temperature));


// TODO: Create a function that takes a string as a parameter and returns the reverse of the string. ***Do not use a console.log() inside of the function ***
function reverseString(string) {
    return string.split("").reverse().join("");
}
console.log(reverseString(`Porsche`));

// TODO: Create a function that takes in a string and returns the number of Vowels in the sentence. E.g. countVowels(‘Javascript’) //output =3 ***Do not use a console.log() inside of the function***
let countVowels = (str) => {
    const vowels = ["a", "e", "i", "o", "u"];
    return str
        .toLowerCase()
        .split("")
        .filter((str) => vowels.includes(str)).length;
};
console.log(countVowels("izhaar"));

// TODO: Create a “isPrime” function that takes a number as a parameter and returns true if the number is prime, and false otherwise. Make sure to test your code with 4 numbers
function isPrime(i) {
    if (i % 2===0){
        return false;                   // i % 2 means that when the number is divisible by any other number besides 1 and its self then the number is not a prime number and makes it false.
    }
    else {
        return true;                    // if the number is only divible by 1 and its self then it is a prime number and makes it true.
    }
}
console.log(isPrime(11));