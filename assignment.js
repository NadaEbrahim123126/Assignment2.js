//q1
let x ="123";
let num = Number(x)+7
console.log(num);

//q2
let age =0;
if(age>0){
console.log("valid");
}else{
    console.log("invalid");

}

//q3
let data =[1,2,3,4,5,6,7,8,9,10]
for (let i = 1; i<= 10; i += 2) {
    console.log(i);
}

//q4
let numbers = [1,2,3,4,5];
let evenNumbers = numbers.filter(num => num % 2 === 0);
console.log(evenNumbers);

//q5
const array1 = [1,2,3]; const array2 = [4,5,6];
const mergedArray = [...array1, ...array2];
console.log(mergedArray);

//q6
let day = 2;
switch (day) {
    case 1:
        console.log("sunday");
        break;
case 2:
    console.log("monday");
    break;
    case 3:
        console.log("tuesday");
        break;
    default:
        console.log("invalid day");
}
        //q7
        let words =["a","ab","abc"];
        let lengths = words.map(word => word.length);
        console.log(lengths);

        //q8
        let number = 15
        if (number % 3 ===0 && number % 5 ===0) {

            console.log("Divisible by both");
        } else{
            console.log("not divisible by both");
        }

        //q9
        const square = num => num * num;
        console.log(square(5))

        //q10
        function Info({ name, age }) {
            return "john is 25 years old";
        }
const user ={ name: "john", age: 25};
console.log(Info(user));

//q11







//q12
function Success() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
});
}
Success().then((message) =>{
    console.log(message);
});

//q13
function findLargest(arr) {
    let max = arr[0];
    for (let num of arr) {
        if (num > max) {
            max = num;
        }
    }
    return max;
}
console.log(findLargest([1,3,7,2,4]));

//q14
function getKeys(obj) {
    return Object.keys(obj);
}
const person = {name: "john", age:30}
console.log(getKeys(person));

//q15
function splitWords(str) {
return str.split(" ")
}
console.log(splitWords("the quick brown fox"));

//essay 1
// for..each:array method that axecutes a callback for each ele.cannot use break or continue.use it for simple arra iterations

//for..of:loop statement works on all interables(arrays,string,maps),it support break and continue.
//use it when you need control over the loop or non array data

//essay2
//hosting:console.log(x)
//var x =10 output is undefined
//temporal dead zone:console.log(a)
//let a = 10
//output is refernceError

//essay 3 
//== vs ===
//== loose Equality:compares values for equality after performing type ceocion

//=== strict Equality compares both the value and the type without converting anything

//essay4
//try..catch: try runs the code and if an error happens catch intercepts it to prevent the app from crashing
//importance of async: async tasks (like API fetching)can fail due to external reasons ,try..catch  handles these failures safely.

//essay5
//type conversion: its when the developer manually converts the string "12" to the number 12
//type coercion:its when js aoutomatically converts a value behind the scenes during an operation 
//ex:1+"2" results in "12"
