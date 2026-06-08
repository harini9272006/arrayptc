// 1) Looping Through an Array
 const numbers = [10, 20, 30, 40];
 //for loop 
// for ( let i = 0; i < numbers.length; i++){
//     console.log(numbers[i]);
// }

//forEach 
// numbers.forEach((num,i) =>{
//     console.log(i,":",num)
// })

//for of 
// for ( let num of numbers) {
//     console.log(num);
// }

// for in 
// for (let i in numbers){
//     console.log(i,":",numbers[i]);
// } 

//2)Loop Through an Object
// const student = {
//   name: "Bala",
//   age: 21,
//   grade: "A"
// };
// for ( let i in student){
//     console.log(i,"",student[i]);
// }

//3) Using map()
// const marks = [50, 60, 70, 80];
// const finalMark = marks.map(num => num - 10);
// console.log(finalMark);

//4)Using filter()
// const values = [5, 12, 8, 25, 3, 15];
// const greater = values.filter(num => num > 10);
// console.log(greater);

//5)Using reduce()
// const nums = [5, 10, 15, 20];
// const total = nums.reduce((sum,nums) => sum + nums,0);
// console.log(total);

