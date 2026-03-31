
// Question-54

// let n = parseInt(prompt("Enter size of array:"));

// let arr = [];
// let sum = 0;


// for (let i = 0; i < n; i++) {
//     arr[i] = parseInt(prompt("Enter element " + (i + 1) + ":"));
//     sum += arr[i];
// }


// let avg = sum / n;


// console.log("Array:", arr);
// console.log("Sum =", sum);
// console.log("Average =", avg);

// Question-55
// let arr = [2, 96, 69, 77, 145, 20];

// let max = arr[0];
// let index = 0;

// for (let i = 1; i < arr.length; i++) {
//     if (arr[i] > max) {
//         max = arr[i];
//         index = i;
//     }
// }

// console.log("Max element =", max);
// console.log("Found at index =", index);

// Question-56

// let arr = [2, 96, 69, 77, 145, 20];

// let first = -Infinity;
// let second = -Infinity;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > first) {
//         second = first;
//         first = arr[i];
//     } else if (arr[i] > second && arr[i] !== first) {
//         second = arr[i];
//     }
// }

// console.log("Second greatest element =", second);

// Question-57

// let arr = [1, 5, 8, 9, 10, 15];

// let isSorted = true;

// for (let i = 0; i < arr.length - 1; i++) {
//     if (arr[i] > arr[i + 1]) {
//         isSorted = false;
//         break;
//     }
// }

// if (isSorted) {
//     console.log("YES");
// } else {
//     console.log("NO");
// }

// Question-58

// let n = parseInt(prompt("Enter size:"));

// let arr = [];
// let rev = [];

// for (let i = 0; i < n; i++) {
//     arr[i] = parseInt(prompt("Enter element " + (i + 1)));
// }


// let j = 0;
// for (let i = n - 1; i >= 0; i--) {
//     rev[j] = arr[i];
//     j++;
// }


// console.log("Original Array:", arr);
// console.log("Reversed Array:", rev);

// Question-59

// let arr = [10, 20, 30, 40, 50];


// let first = arr[0];


// for (let i = 0; i < arr.length - 1; i++) {
//     arr[i] = arr[i + 1];
// }


// arr[arr.length - 1] = first;

// console.log("After Left Rotation:", arr);

// Question-60

// let arr = [10, 20, 30, 40, 50];
// let k = 2;

// let n = arr.length;


// k = k % n;

// for (let r = 1; r <= k; r++) {
//     let first = arr[0];

//     for (let i = 0; i < n - 1; i++) {
//         arr[i] = arr[i + 1];
//     }

//     arr[n - 1] = first;
// }

// console.log("After Rotation:", arr);

// Question-61

// let arr = [10, 20, 30, 40, 50];

// let i = 0;
// let j = arr.length - 1;

// while (i < j) {
    
//     let temp = arr[i];
//     arr[i] = arr[j];
//     arr[j] = temp;

//     i++;
//     j--;
// }

// console.log("Reversed Array:", arr);

// Question-62

// let arr = [10, 20, 30, 40, 50];

// let key = parseInt(prompt("Enter element to search:"));

// let index = -1;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === key) {
//         index = i;
//         break;
//     }
// }

// console.log("Index =", index);

// Question-63

// let arr = [10, 20, 30, 40, 50]; 
// let key = parseInt(prompt("Enter element to search:"));

// let low = 0;
// let high = arr.length - 1;
// let index = -1;

// while (low <= high) {
//     let mid = Math.floor((low + high) / 2);

//     if (arr[mid] === key) {
//         index = mid;
//         break;
//     } else if (key < arr[mid]) {
//         high = mid - 1;
//     } else {
//         low = mid + 1;
//     }
// }

// console.log("Index =", index);

// Question-64

// let arr = [2, -3, 5, -1, 6, -4];

// let left = 0;
// let right = arr.length - 1;

// while (left < right) {

//     if (arr[left] < 0) {
//         left++;
//     } else if (arr[right] > 0) {
//         right--;
//     } else {
        
//         let temp = arr[left];
//         arr[left] = arr[right];
//         arr[right] = temp;

//         left++;
//         right--;
//     }
// }

// console.log(arr);

// Question-66

// let arr = [1, 2, 3, 7, 5];
// let target = 12;

// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//     let sum = 0;

//     for (let j = i; j < arr.length; j++) {
//         sum += arr[j];

//         if (sum === target) {
//             count++;
//         }
//     }
// }

// console.log("Count =", count);

// Question-67


// function factorial(n) {
//     let fact = 1;

//     for (let i = 1; i <= n; i++) {
//         fact *= i;
//     }

//     return fact;
// }

// function isStrong(num) {
//     let temp = num;
//     let sum = 0;

//     while (temp > 0) {
//         let digit = temp % 10;
//         sum += factorial(digit);
//         temp = Math.floor(temp / 10);
//     }

//     return sum === num;
// }


// let num = parseInt(prompt("Enter number:"));

// if (isStrong(num)) {
//     console.log("Strong Number");
// } else {
//     console.log("Not Strong Number");
// }

// Question-68

// function factorial(n) {
//     let fact = 1;

//     for (let i = 1; i <= n; i++) {
//         fact *= i;
//     }

//     return fact;
// }

// function isSpecial(num) {
//     let temp = num;
//     let sum = 0;

//     while (temp > 0) {
//         let digit = temp % 10;
//         sum += factorial(digit);
//         temp = Math.floor(temp / 10);
//     }

//     return sum === num;
// }

// let num = parseInt(prompt("Enter number:"));

// if (isSpecial(num)) {
//     console.log("Special Number");
// } else {
//     console.log("Not Special Number");
// }

// Question-69

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let result = [];

// for (let i = 0; i < arr1.length; i++) {
//     result.push(arr1[i]);
// }

// for (let i = 0; i < arr2.length; i++) {
//     result.push(arr2[i]);
// }

// console.log(result);

// Question-70

// let nums = [0, 2, 1, 5, 3, 4];

// let ans = [];

// for (let i = 0; i < nums.length; i++) {
//     ans[i] = nums[nums[i]];
// }

// console.log(ans);