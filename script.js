// ==================================================
// ASSIGNMENT 21–25 : STRING METHODS
// ==================================================

// QUESTION 1
var firstName = prompt("Enter your first name:");
var lastName = prompt("Enter your last name:");
var fullName = firstName + " " + lastName;
alert("Hello " + fullName);

// QUESTION 2
var mobileModel = prompt("Enter your favorite mobile phone model:");
console.log("Length of mobile model:", mobileModel.length);

// QUESTION 3
var word = "Pakistani";
console.log("Index of n:", word.indexOf("n"));

// QUESTION 4
var word2 = "Hello World";
console.log("Last index of l:", word2.lastIndexOf("l"));

// QUESTION 5
var word3 = "Pakistani";
console.log("Character at 3rd index:", word3.charAt(3));

// QUESTION 6
var firstName2 = prompt("Enter your first name:");
var lastName2 = prompt("Enter your last name:");
var fullName2 = firstName2.concat(" ", lastName2);
alert("Hello " + fullName2);

// QUESTION 7
var city = "Hyderabad";
var newCity = city.replace("Hyder", "Islam");
console.log(newCity);

// QUESTION 8
var message = "Ali and Sami are best friends. They play cricket and football together.";
var newMessage = message.replace(/and/g, "&");
console.log(newMessage);

// QUESTION 9
var value = "472";
var numberValue = Number(value);
console.log("Value:", value);
console.log("Type:", typeof value);
console.log("Value:", numberValue);
console.log("Type:", typeof numberValue);

// QUESTION 10
var userInput = prompt("Enter a word:");
console.log("Uppercase:", userInput.toUpperCase());

// QUESTION 11
var userInput2 = prompt("Enter a sentence:");
var titleWords = userInput2.toLowerCase().split(" ");

for (var i = 0; i < titleWords.length; i++) {
    if (titleWords[i].length > 0) {
        titleWords[i] = titleWords[i].charAt(0).toUpperCase() + titleWords[i].slice(1);
    }
}
console.log("Title case:", titleWords.join(" "));

// QUESTION 12
var num = 35.36;
var numString = num.toString().replace(".", "");
console.log(numString);

// QUESTION 13
var username = prompt("Enter your username:");
var invalidUsername = false;

while (username !== null) {
    invalidUsername = false;

    for (var i = 0; i < username.length; i++) {
        var characterCode = username.charCodeAt(i);

        if (
            characterCode === 33 ||
            characterCode === 44 ||
            characterCode === 46 ||
            characterCode === 64
        ) {
            invalidUsername = true;
            break;
        }
    }

    if (invalidUsername === false) {
        break;
    }

    username = prompt("Please enter a valid username:");
}
console.log("Username:", username);

// QUESTION 14
var A = ["cake", "apple pie", "cookie", "chips", "patties"];
var bakeryItem = prompt("Welcome to ABC Bakery. What do you want to order?");
var itemFound = false;

if (bakeryItem !== null) {
    for (var i = 0; i < A.length; i++) {
        if (A[i].toLowerCase() === bakeryItem.toLowerCase()) {
            itemFound = true;
            alert(bakeryItem + " is available at index " + i);
            break;
        }
    }

    if (itemFound === false) {
        alert("We are sorry. " + bakeryItem + " is not available in our bakery.");
    }
}

// QUESTION 15
var password = prompt("Enter your password:");

function isValidPassword(pass) {
    if (pass === null || pass.length < 6) {
        return false;
    }

    if (!/[a-zA-Z]/.test(pass) || !/[0-9]/.test(pass)) {
        return false;
    }

    if (/^[0-9]/.test(pass)) {
        return false;
    }

    return true;
}

while (password !== null && !isValidPassword(password)) {
    password = prompt("Enter a valid password. It must contain alphabets and numbers, must not start with a number, and must be at least 6 characters long:");
}
console.log("Password:", password);

// QUESTION 16
var university = "University of Karachi";
var universityArray = university.split(" ");
console.log("Array:", universityArray);

for (var i = 0; i < universityArray.length; i++) {
    console.log(universityArray[i]);
}

// QUESTION 17
var inputString = prompt("Enter a word:");
if (inputString !== null && inputString.length > 0) {
    console.log("Last character:", inputString.charAt(inputString.length - 1));
}

// QUESTION 18
var sentence = "The quick brown fox jumps over the lazy dog";
var countThe = (sentence.match(/\bthe\b/gi) || []).length;
console.log("Occurrences of the word 'the':", countThe);


// ==================================================
// ASSIGNMENT 26–30 : MATH METHODS
// ==================================================

// QUESTION 1
var positiveNumber = Number(prompt("Enter a positive integer:"));
console.log("Number:", positiveNumber);
console.log("Round off value:", Math.round(positiveNumber));
console.log("Floor value:", Math.floor(positiveNumber));
console.log("Ceil value:", Math.ceil(positiveNumber));

// QUESTION 2
var negativeNumber = Number(prompt("Enter a negative floating point number:"));
console.log("Number:", negativeNumber);
console.log("Round off value:", Math.round(negativeNumber));
console.log("Floor value:", Math.floor(negativeNumber));
console.log("Ceil value:", Math.ceil(negativeNumber));

// QUESTION 3
var number = Number(prompt("Enter a number:"));
console.log("Absolute value:", Math.abs(number));

// QUESTION 4
var dice = Math.floor(Math.random() * 6) + 1;
console.log("Dice value:", dice);

// QUESTION 5
var coin = Math.floor(Math.random() * 2);

if (coin === 0) {
    console.log("Heads");
} else {
    console.log("Tails");
}

// QUESTION 6
var randomNumber = Math.floor(Math.random() * 100) + 1;
console.log("Random number between 1 and 100:", randomNumber);

// QUESTION 7
var weightInput = prompt("Enter your weight (e.g. 50, 50kgs, 50.2kgs, 50.2kilograms):");
var weight = parseFloat(weightInput);
console.log("Your weight is:", weight, "kilograms");

// QUESTION 8
var secretNumber = Math.floor(Math.random() * 10) + 1;
var userGuess = Number(prompt("Guess a secret number between 1 and 10:"));

if (userGuess === secretNumber) {
    alert("Congratulations! You guessed the correct number.");
} else {
    alert("Try again! The secret number was " + secretNumber);
}


// ==================================================
// ASSIGNMENT 31–34 : DATE METHODS
// ==================================================

// QUESTION 1
var currentDate = new Date();
console.log("Current date and time:", currentDate);

// QUESTION 2
var monthNames = [
    "January", "February", "March", "April",
    "May", "June", "July", "August",
    "September", "October", "November", "December"
];

var currentMonth = new Date().getMonth();
alert("Current month: " + monthNames[currentMonth]);

// QUESTION 3
var dayNames = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

var currentDay = new Date().getDay();
alert(dayNames[currentDay].slice(0, 3));

// QUESTION 4
var today = new Date().getDay();

if (today === 0 || today === 6) {
    alert("It's Fun day");
}

// QUESTION 5
var date = new Date().getDate();

if (date < 16) {
    console.log("First fifteen days of the month");
} else {
    console.log("Last days of the month");
}

// QUESTION 6
var currentDateTime = new Date();
elapsedMinutes = Math.floor(currentDateTime.getTime() / (1000 * 60));
console.log("Minutes since January 1, 1970:", elapsedMinutes);

// QUESTION 7
var currentHour = new Date().getHours();

if (currentHour < 12) {
    alert("Its AM");
} else {
    alert("Its PM");
}

// QUESTION 8
var laterDate = new Date(2020, 11, 31);
console.log("Later date:", laterDate);

// QUESTION 9
var ramadanDate = new Date(2015, 5, 18);
var todayDate = new Date();

var difference = todayDate.getTime() - ramadanDate.getTime();
var daysPassed = Math.floor(difference / (1000 * 60 * 60 * 24));

alert(daysPassed + " days have passed since 1st Ramadan, 2015.");

// QUESTION 10
var referenceDate = new Date("January 1, 1970");
var beginningOf2015 = new Date("January 1, 2015");

var secondsElapsed = Math.floor(
    (beginningOf2015.getTime() - referenceDate.getTime()) / 1000
);

console.log("Seconds elapsed between reference date and beginning of 2015:", secondsElapsed);

// QUESTION 11
var currentTime = new Date();
var currentHours = currentTime.getHours();
currentTime.setHours(currentHours + 1);
console.log("Date and time one hour ahead:", currentTime);

// QUESTION 12
var hundredYearsBack = new Date();
hundredYearsBack.setFullYear(hundredYearsBack.getFullYear() - 100);
alert("Date 100 years back: " + hundredYearsBack);

// QUESTION 13
var age = Number(prompt("Enter your age:"));
var currentYear = new Date().getFullYear();
var birthYear = currentYear - age;

console.log("Your age is:", age);
console.log("Your birth year is:", birthYear);

// QUESTION 14
var customerName = prompt("Enter customer name:");
var currentMonthName = prompt("Enter current month:");
var numberOfUnits = Number(prompt("Enter number of units:"));
var chargesPerUnit = Number(prompt("Enter charges per unit:"));
var latePaymentSurcharge = Number(prompt("Enter late payment surcharge:"));

var netAmount = numberOfUnits * chargesPerUnit;
var grossAmount = netAmount + latePaymentSurcharge;

console.log("K-Electric Bill");
console.log("Customer Name:", customerName);
console.log("Current Month:", currentMonthName);
console.log("Number of units:", numberOfUnits);
console.log("Charges per unit:", chargesPerUnit.toFixed(2));
console.log("Net Amount Payable (within Due Date):", netAmount.toFixed(2));
console.log("Late Payment Surcharge:", latePaymentSurcharge.toFixed(2));
console.log("Gross Amount Payable (after Due Date):", grossAmount.toFixed(2));


// ==================================================
// ASSIGNMENT 35–38 : FUNCTIONS
// ==================================================

// QUESTION 1
function showDateTime() {
    console.log(new Date());
}
showDateTime();

// QUESTION 2
function greetUser(firstName, lastName) {
    alert("Hello " + firstName + " " + lastName);
}

var first = prompt("Enter first name:");
var last = prompt("Enter last name:");
greetUser(first, last);

// QUESTION 3
function addNumbers(num1, num2) {
    return num1 + num2;
}

var firstNumber = Number(prompt("Enter first number:"));
var secondNumber = Number(prompt("Enter second number:"));
console.log("Sum:", addNumbers(firstNumber, secondNumber));

// QUESTION 4
function calculator(num1, num2, operator) {
    if (operator === "+") {
        return num1 + num2;
    } else if (operator === "-") {
        return num1 - num2;
    } else if (operator === "*") {
        return num1 * num2;
    } else if (operator === "/") {
        return num1 / num2;
    } else {
        return "Invalid operator";
    }
}

var number1 = Number(prompt("Enter first number:"));
var number2 = Number(prompt("Enter second number:"));
var operator = prompt("Enter operator (+, -, *, /):");
console.log("Result:", calculator(number1, number2, operator));

// QUESTION 5
function squareNumber(number) {
    return number * number;
}

var squareInput = Number(prompt("Enter a number:"));
console.log("Square:", squareNumber(squareInput));

// QUESTION 6
function factorial(number) {
    var result = 1;

    for (var i = 1; i <= number; i++) {
        result = result * i;
    }

    return result;
}

var factorialInput = Number(prompt("Enter a number:"));
console.log("Factorial:", factorial(factorialInput));

// QUESTION 7
function counting(start, end) {
    for (var i = start; i <= end; i++) {
        console.log(i);
    }
}

var startNumber = Number(prompt("Enter starting number:"));
var endNumber = Number(prompt("Enter ending number:"));
counting(startNumber, endNumber);

// QUESTION 8
function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(number) {
        return number * number;
    }

    return Math.sqrt(
        calculateSquare(base) + calculateSquare(perpendicular)
    );
}

var base = Number(prompt("Enter base:"));
var perpendicular = Number(prompt("Enter perpendicular:"));
console.log("Hypotenuse:", calculateHypotenuse(base, perpendicular));

// QUESTION 9
function calculateRectangleArea(width, height) {
    return width * height;
}

var width = 10;
var height = 20;

console.log("Area using arguments as values:", calculateRectangleArea(10, 20));
console.log("Area using arguments as variables:", calculateRectangleArea(width, height));

// QUESTION 10
function checkPalindrome(text) {
    var reversedText = text.split("").reverse().join("");

    if (text.toLowerCase() === reversedText.toLowerCase()) {
        return "It is a palindrome";
    } else {
        return "It is not a palindrome";
    }
}

var palindromeInput = prompt("Enter a word:");

if (palindromeInput !== null) {
    console.log(checkPalindrome(palindromeInput));
}

// QUESTION 11
function titleCaseSentence(sentence) {
    var words = sentence.toLowerCase().split(" ");

    for (var i = 0; i < words.length; i++) {
        if (words[i].length > 0) {
            words[i] = words[i].charAt(0).toUpperCase() + words[i].slice(1);
        }
    }

    return words.join(" ");
}

var sentenceInput = prompt("Enter a sentence:");
console.log(titleCaseSentence(sentenceInput));

// QUESTION 12
function findLongestWord(sentence) {
    var words = sentence.split(" ");
    var longestWord = "";

    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longestWord.length) {
            longestWord = words[i];
        }
    }

    return longestWord;
}

var sentenceForLongest = prompt("Enter a sentence:");
console.log("Longest word:", findLongestWord(sentenceForLongest));

// QUESTION 13
function countLetter(sentence, letter) {
    var count = 0;

    for (var i = 0; i < sentence.length; i++) {
        if (sentence.charAt(i).toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }

    return count;
}

var countSentence = "JSResourceS.com";
var letterInput = "o";
console.log("Occurrences:", countLetter(countSentence, letterInput));

// QUESTION 14
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    console.log("The circumference is " + circumference);
}

function calcArea(radius) {
    var area = Math.PI * radius * radius;
    console.log("The area is " + area);
}

var radius = Number(prompt("Enter radius of circle:"));
calcCircumference(radius);
calcArea(radius);


// ==================================================
// ASSIGNMENT 38–44 : FUNCTIONS, SWITCH
// ==================================================

// QUESTION 1
function power(a, b) {
    var result = 1;

    for (var i = 1; i <= Math.abs(b); i++) {
        result = result * a;
    }

    if (b < 0) {
        result = 1 / result;
    }

    return result;
}

var baseNumber = Number(prompt("Enter base:"));
var exponent = Number(prompt("Enter exponent:"));
console.log("Answer:", power(baseNumber, exponent));

// QUESTION 2
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || year % 400 === 0) {
        return true;
    } else {
        return false;
    }
}

var yearInput = Number(prompt("Enter a year:"));

if (isLeapYear(yearInput)) {
    console.log(yearInput + " is a leap year.");
} else {
    console.log(yearInput + " is not a leap year.");
}

// QUESTION 3
function calculateSemiPerimeter(a, b, c) {
    return (a + b + c) / 2;
}

function calculateTriangleArea(a, b, c) {
    var s = calculateSemiPerimeter(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

var side1 = Number(prompt("Enter first side:"));
var side2 = Number(prompt("Enter second side:"));
var side3 = Number(prompt("Enter third side:"));
console.log("Area of triangle:", calculateTriangleArea(side1, side2, side3));

// QUESTION 4
function calculateAverage(marks1, marks2, marks3) {
    return (marks1 + marks2 + marks3) / 3;
}

function calculatePercentage(marks1, marks2, marks3) {
    var obtainedMarks = marks1 + marks2 + marks3;
    return (obtainedMarks / 300) * 100;
}

function mainFunction() {
    var subject1 = Number(prompt("Enter marks of subject 1:"));
    var subject2 = Number(prompt("Enter marks of subject 2:"));
    var subject3 = Number(prompt("Enter marks of subject 3:"));

    var average = calculateAverage(subject1, subject2, subject3);
    var percentage = calculatePercentage(subject1, subject2, subject3);

    console.log("Average marks:", average);
    console.log("Percentage:", percentage + "%");
}

mainFunction();

// QUESTION 5
function customIndexOf(text, character) {
    for (var i = 0; i < text.length; i++) {
        if (text.charAt(i) === character) {
            return i;
        }
    }

    return -1;
}

var searchText = prompt("Enter a string:");
var searchCharacter = prompt("Enter a single character:");
console.log("Index:", customIndexOf(searchText, searchCharacter));

// QUESTION 6
function removeVowels(sentence) {
    return sentence.replace(/[aeiou]/gi, "");
}

var vowelSentence = prompt("Enter a sentence (maximum 25 characters):");

if (vowelSentence !== null && vowelSentence.length <= 25) {
    console.log("Sentence without vowels:", removeVowels(vowelSentence));
} else {
    console.log("Please enter a sentence with maximum 25 characters.");
}

// QUESTION 7
function countSuccessiveVowels(sentence) {
    var count = 0;

    for (var i = 0; i < sentence.length - 1; i++) {
        var pair = sentence.charAt(i).toLowerCase() +
                   sentence.charAt(i + 1).toLowerCase();

        switch (pair) {
            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":
                count++;
                console.log("Vowel pair:", pair);
                break;
        }
    }

    return count;
}

var vowelPairSentence = "Pleases read this application and give me gratuity";
console.log("Total successive vowel pairs:", countSuccessiveVowels(vowelPairSentence));

// QUESTION 8
function convertToMeters(kilometers) {
    return kilometers * 1000;
}

function convertToFeet(kilometers) {
    return kilometers * 3280.839895;
}

function convertToInches(kilometers) {
    return kilometers * 39370.07874;
}

function convertToCentimeters(kilometers) {
    return kilometers * 100000;
}

var kilometers = Number(prompt("Enter distance in kilometers:"));

console.log("Meters:", convertToMeters(kilometers));
console.log("Feet:", convertToFeet(kilometers));
console.log("Inches:", convertToInches(kilometers));
console.log("Centimeters:", convertToCentimeters(kilometers));

// QUESTION 9
function calculateOvertimePay(hoursWorked) {
    if (hoursWorked > 40) {
        return (hoursWorked - 40) * 12;
    } else {
        return 0;
    }
}

var hours = Number(prompt("Enter hours worked:"));
console.log("Overtime pay: Rs. " + calculateOvertimePay(hours));

// QUESTION 10
var amountInHundreds = Number(prompt("Enter amount in hundreds:"));
var amount = amountInHundreds * 100;

var hundredNotes = Math.floor(amount / 100);
amount = amount % 100;

var fiftyNotes = Math.floor(amount / 50);
amount = amount % 50;

var tenNotes = Math.floor(amount / 10);

console.log("100 rupee notes:", hundredNotes);
console.log("50 rupee notes:", fiftyNotes);
console.log("10 rupee notes:", tenNotes);