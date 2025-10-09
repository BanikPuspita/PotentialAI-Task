// set - 1

// ques - 1

let fruits = ['apple', 'banana'];

fruits.push('mango');
console.log(fruits); 

fruits.unshift('kiwi');
console.log(fruits); 

// ques - 2


let numbers = [10, 20, 30, 40, 50];
numbers.splice(1, 2, 25, 27);
console.log(numbers);


// ques - 3

let text = "Hello";
[...text].forEach(char => console.log(char));



// ques - 4


let nums = [1, 2, 3, 4];
let doubled = nums.map(n => n * 2);
console.log(doubled); // [2, 4, 6, 8]


// ques - 5


let ages = [12, 18, 25, 30];

console.log(ages.every(a => a >= 18)); 
console.log(ages.some(a => a >= 18));  




// set - 2


// ques - 1

let number = [2, 5, 8, 1, 10];
let result = number.filter(num => num > 5);
console.log(result); 

// ques - 2

let numsReduce = [10, 20, 30];
let total = numsReduce.reduce((sum, n) => sum + n, 0);
console.log(total); 




// ques - 3

let numsFind = [2, 4, 7, 9, 10];
let firstOdd = numsFind.find(n => n % 2 !== 0);
console.log(firstOdd); 



// ques - 4


let letters = ['d', 'a', 'c', 'b'];

letters.sort();
console.log(letters); 

letters.reverse();
console.log(letters); 


// ques - 5

let namesSort = ['Zara', 'Ali', 'John', 'Bella'];
namesSort.sort();
console.log(namesSort); 


namesSort.sort(() => Math.random() - 0.5);
console.log(namesSort); 


// set - 3

// ques - 1

let students = [
  { name: 'Asha', score: 85 },
  { name: 'Rafi', score: 92 },
  { name: 'Mina', score: 78 }
];

let highest = students.reduce((max, s) => s.score > max ? s.score : max, 0);
console.log(highest);

// ques - 2


let users = [
  { name: 'Rahim', active: false },
  { name: 'Karim', active: true }
];

let hasActiveUser = users.some(user => user.active);
console.log(hasActiveUser); 


// ques - 3

let numbersMap = [10, 20, 30];
let stringNumbers = numbersMap.map(n => n.toString());
console.log(stringNumbers); // ["10", "20", "30"]


// ques - 4

let cars = ['BMW', 'Toyota', 'Tesla'];

cars.shift();       
cars.unshift('Honda'); 

console.log(cars);



// ques - 5

let emptyArr = [];
let removed = emptyArr.pop();
console.log(removed); 
console.log(emptyArr); 

