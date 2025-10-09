## **Set 1**

## 1. What is the difference between push() and unshift()? provide an example.

The primary difference between push() and unshift() in JavaScript, when used with arrays, lies in where they add elements to the array.

push(): This method adds one or more elements to the end of an array. It modifies the original array and returns the new length of the array. 


unshift(): This method adds one or more elements to the beginning of an array. It also modifies the original array and returns the new length of the array. When unshift() adds elements to the beginning, it shifts all existing elements to higher indices. 


```ts
let fruits = ['apple', 'banana'];

fruits.push('mango');
console.log(fruits); 

fruits.unshift('kiwi');
console.log(fruits); 


```

## 2. How does splice() work when adding and removing elements at the same time? provide an example.

The splice() method in JavaScript allows for the simultaneous addition and removal of elements within an array. It modifies the array in place and returns an array containing the removed elements.

Removal: The splice() method first removes deleteCount elements from the array, starting at the start index.

Addition: After the removal, any item1, item2, ... arguments provided are then inserted into the array at the start index.

```ts
let numbers = [10, 20, 30, 40, 50];
numbers.splice(1, 2, 25, 27);
console.log(numbers); 


```


## 3. How can you forEach() to print each character in a string? provide example

To use forEach() to print each character in a string, the string must first be converted into an iterable collection of characters. This is commonly achieved by converting the string to a character array or a stream of characters, depending on the programming language.


```ts
let text = "Hello";
[...text].forEach(char => console.log(char));


```



## 4. Explain how map() works and give an example of multiplying each number in an array by 2

The map() method in JavaScript is an array method that creates a new array by calling a provided function on every element in the calling array. It does not modify the original array. Instead, it returns a new array containing the results of applying the callback function to each element.
Here's how it works:
Iteration: map() iterates over each element of the array it's called on, from the first element to the last.
Callback Function: For each element, it executes a provided "callback" function. This function can take up to three arguments:
currentValue: The current element being processed in the array.
index (optional): The index of the current element being processed.
array (optional): The array map() was called upon.
Return Value: The callback function must return a value. This returned value becomes an element in the new array that map() is building.
New Array: After processing all elements, map() returns a completely new array containing all the values returned by the callback function.



```ts
let nums = [1, 2, 3, 4];
let doubled = nums.map(n => n * 2);
console.log(doubled); 


```


## 5. What is the difference between every() and some()? provide example

The every() method tests whether all elements in the array pass the test implemented by the provided function, returning true or false. In contrast, some() tests whether at least one element passes the test.

```ts
let ages = [12, 18, 25, 30];

console.log(ages.every(a => a >= 18)); 
console.log(ages.some(a => a >= 18));  


```


## **Set 2**

## 1. How can you use filter() to get all numbers greater than 5 from an array?

The filter() method is used to create a new array containing all elements from an existing array that satisfy a given condition. To get all numbers greater than 5 from an array, you can provide a callback function to filter() that checks if each number is greater than 5.



```ts
let number = [2, 5, 8, 1, 10];
let result = number.filter(num => num > 5);
console.log(result); 


```


## 2. How does reduce() work to find the sum of numbers in an array? provide an example

The reduce() method, available in many programming languages like JavaScript and Python, iterates over the elements of an array and applies a "reducer" function to each element, ultimately reducing the array to a single output value. When finding the sum of numbers in an array, reduce() works by maintaining an accumulator that stores the running total.

```ts
let numsReduce = [10, 20, 30];
let total = numsReduce.reduce((sum, n) => sum + n, 0);
console.log(total); 

```

## 3. How can you use find() to get the first odd number from an array? provide an example

The find() method in JavaScript can be used to get the first element in an array that satisfies a provided testing function. To find the first odd number, the testing function would check if a number is odd.

```ts
let numsFind = [2, 4, 7, 9, 10];
let firstOdd = numsFind.find(n => n % 2 !== 0);
console.log(firstOdd); 


```

### 4. What is the difference between sort() and reverse()? provide example

sort() arranges elements in a defined order (ascending by default), while reverse() changes the order of elements to the opposite of their current sequence. sort() fundamentally reorders items by value, whereas reverse() simply flips the existing sequence, regardless of the values. 

```ts
let letters = ['d', 'a', 'c', 'b'];

letters.sort();
console.log(letters); 

letters.reverse();
console.log(letters); 


```


## 5. How do you sort an array of strings alphabetically? Then make it desynchronized. provide an example.

To sort an array of strings alphabetically and then "desynchronize" it (which can be interpreted as shuffling or randomizing its order), the following steps can be taken:
1. Sort the Array Alphabetically:
Most programming languages provide built-in functions or methods to sort arrays of strings alphabetically. These methods typically use lexicographical comparison based on Unicode values.
2. Desynchronize (Shuffle) the Array:
To desynchronize or randomize the order of the elements, a shuffling algorithm can be applied. A common approach is the Fisher-Yates shuffle algorithm, which involves iterating through the array and swapping each element with a randomly chosen element from the remaining unsorted portion of the array.


```ts

let namesSort = ['Zara', 'Ali', 'John', 'Bella'];
namesSort.sort();
console.log(namesSort); 


namesSort.sort(() => Math.random() - 0.5);
console.log(namesSort); 


```

## **Set 3**

## 1. How do you reduce() to get all the highest score from an array of students? provide an example.

The reduce() method can be used to iterate through an array and accumulate a single value. To find the highest score, the accumulator would store the current highest score found, and the callback function would compare it with the current student's score, returning the larger of the two.


```ts
let students = [
  { name: 'Asha', score: 85 },
  { name: 'Rafi', score: 92 },
  { name: 'Mina', score: 78 }
];

let highest = students.reduce((max, s) => s.score > max ? s.score : max, 0);
console.log(highest);


```

## 2. How does some() work with nested objects? provide example

The some() method checks if at least one element in an array satisfies a condition provided by a callback function. When dealing with nested objects, the callback function can access properties within those nested objects to perform the check.


```ts
let users = [
  { name: 'Rahim', active: false },
  { name: 'Karim', active: true }
];

let hasActiveUser = users.some(user => user.active);
console.log(hasActiveUser); 


```

## 3. Using map() how can you convert an array of numbers to an array of strings? provide example

The map() method creates a new array by calling a provided function on every element in the original array. To convert numbers to strings, the callback function can use the toString() method or template literals.

```ts
let numbersMap = [10, 20, 30];
let stringNumbers = numbersMap.map(n => n.toString());
console.log(stringNumbers); // ["10", "20", "30"]


```

## 4. How can you use shift() and unshift() to manipulate the first element of an array? provide example

shift() removes the first element from an array and returns that removed element.
unshift() adds one or more elements to the beginning of an array and returns the new length of the array.

```ts
let cars = ['BMW', 'Toyota', 'Tesla'];

cars.shift();       
cars.unshift('Honda'); 

console.log(cars);


```

## 5. What happens when you see pop() on an empty array? provide example

When pop() is called on an empty array, it returns undefined. It does not throw an error.


```ts
let emptyArr = [];
let removed = emptyArr.pop();
console.log(removed); 
console.log(emptyArr); 


```