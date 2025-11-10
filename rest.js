//collects remaining values
//collect  multiple elements into one array or object.
function sum(...numbers) {
    return numbers.reduce((total, n) => total + n);
}
console.log(sum(1,2,3,4,7));

//practice task 1
function addAll(...number) {
    return number.reduce((sum, n) => sum + n);
}
console.log(addAll(5,10,15));

//practice task 2
const[first,...rest] = [10,20,30,40];
console.log("First:",first);
console.log("rest:",rest);