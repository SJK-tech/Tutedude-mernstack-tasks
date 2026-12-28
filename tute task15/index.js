//name function
function maxnum(array) {
    let max = array[0];
    for (let i = 1; i < array.length; i++) {
        if (array[i] > max) {
            max = array[i];
        }
    }
    return max;
}

//anonymous function
const sumarray = function(array) {
    let sum = 0;
    for (let i = 0; i < array.length; i++) {
        sum += array[i];
    }
    return sum;
};

//arrow function
const countodd = (array) => {
    let count = 0;
    for (let i = 0; i < array.length; i++) {
        if (array[i] % 2 !== 0) {
            count++;
        }
    }
    return count;
};

a=[5, 9, 4, 19, 2, 3, 7, 11, 15];
console.log("Maximum number in the array is: " + maxnum(a));
console.log("Sum of all numbers in the array is: " + sumarray(a));
console.log("Count of odd numbers in the array is: " + countodd(a));