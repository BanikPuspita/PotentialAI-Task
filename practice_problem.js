// Array and Index

let students = ["John", "Alice", "Bob", "Steve"];
console.log(students[0]);
console.log(students.length);

let fruit = ["kiwi", "guava", "mango", "orange"];
console.log(fruit);

// Push method

let fruits = ["apple", "banana"];
fruits.push("orange");
console.log(fruits);

// Pop method

let popFruits = ["apple", "banana", "orange"];
popFruits.pop();
console.log(popFruits);

let snacks = ["chips", "cookies", "cake"];
snacks.pop();
console.log(snacks);

// shift method

let shiftFruits = ["apple", "banana", "orange"];
shiftFruits.shift();
console.log(shiftFruits);

let vehicles = ["car", "bus", "bike"];
vehicles.shift();
console.log(vehicles);

// unshift method

let unshiftFruits = ["banana", "orange"];
unshiftFruits.unshift("apple");
console.log(unshiftFruits);

let flowers = ["rose", "lily"];
flowers.unshift("tulip");
console.log(flowers);

// slice method

let sliceFruits = ["apple", "banana", "orange"];
sliceFruits.splice(1, 1, "kiwi");
console.log(sliceFruits);

let songs = ["song1", "song2", "song3", "song4", "song5"];
let favoriteSongs = songs.slice(1, 4);
console.log(favoriteSongs);

// ForEach method

let numbers = [1, 2, 3];
numbers.forEach((num) => console.log(num));



let colors = ['red', 'green', 'blue'];
colors.forEach(function(color, index) {
  console.log(index, color);
});


// Map method

let mapNumbers = [1, 2, 3];
let doubled = mapNumbers.map((num) => num * 2);
console.log(doubled);


// Filter method

let filterNum = [1, 2, 3, 4];
let evenNumbers = filterNum.filter((num) => num % 2 === 0);
console.log(evenNumbers);


let ages = [12, 18, 25, 30, 15];
let adults = ages.filter(age => age >= 18);

console.log(adults);



// Find method

let findNumbers = [1, 2, 3, 4];
let found = findNumbers.find((num) => num > 2);
console.log(found);


let friend = ['Rahim', 'Karim', 'Rina', 'Sajid'];
let find = friend.find(name => name.startsWith('R'));

console.log(found);


// Some method

let someNum = [1, 2, 3, 4];
let hasEven = someNum.some((num) => num % 2 === 0);
console.log(hasEven);


let scores = [30, 45, 70, 90];
let hasPassed = scores.some(score => score >= 50);
console.log(hasPassed);


// Every method

let every = [2, 4, 6];
let allEven = every.every((num) => num % 2 === 0);
console.log(allEven);


let marks = [80, 90, 85, 88];
let allPassed = marks.every(mark => mark >= 50);

console.log(allPassed);



// Sort method

let sortNum = [4, 2, 3, 1];
sortNum.sort();
console.log(sortNum);


let names = ["puspita", "bakia", "purba", "maymona"];
names.sort();
console.log(names);


names.sort((a, b) => b.localeCompare(a));
console.log(names);


let fruity = ['banana', 'apple', 'cherry'];
fruits.sort();
console.log(fruity);



// Reduce method

let reduceNumbers = [1, 2, 3, 4, 5];
let sum = reduceNumbers.reduce((accumulator, currentValue) => {
  return accumulator + currentValue;
}, 0);
console.log(sum);



let people = [
  { name: "John", age: 25 },
  { name: "Jane", age: 22 },
  { name: "Jack", age: 22 },
  { name: "Jill", age: 30 },
];
let groupedByAge = people.reduce((accumulator, person) => {
  let age = person.age;
  if (!accumulator[age]) {
    accumulator[age] = [];
  }
  accumulator[age].push(person);
  return accumulator;
}, {});
console.log(groupedByAge);



let prices = [10, 20, 30];
let total = prices.reduce((sum, price) => sum + price, 0);
console.log(total);
