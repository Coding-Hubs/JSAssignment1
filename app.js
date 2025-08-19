// Question 1
// You are provided with two numbers A and B. Your task is to add these two numbers. 
// Note: You have to complete AddTwoNumbers function. No need to take any input. 

function AddTwoNumbers(A, B){
          return A+B;
}

let A=2;
let B=5;
console.log(AddTwoNumbers(A,B))

// Question 2
// You are given two number first as A� and second as B� and check if both conditions 
// (A<10�<10 and A>B�>�) are satisfied or not with the help of operators. 
// Note: You have to complete Is_Valid function. No need to take any input. 

function Is_Valid(A1,B1){
          if(A1<10 && A1>B1){
                    return "satisfied"
          }
          return "not satisfied"
}
let A1 = 5;
let B1 = 3;

let result = Is_Valid(A1,B1);
console.log(result)

// Question 3
// You are given two numbers A� and B�. You need to do the following checks: 
// 1. 
// if both are divisible by 10 console true. 
// 2. 
// 3. 
// if both are not divisible by 10 console false. 
// if one of them only is divisible by 10 console true. 
// Use operator to do this. 
// Note: You have to complete Check function. No need to take any input. 

function check(A3,B3){
          if (A3%10==0 && B3%10==0){
                    return true;
          }
          if (A3%10!=0 && B3%10!=0){
                    return false;
          }
          if (A3%10==0 || B3%10==0){
                    return true;
          }
}

let A3 =12 
let B3 =20
console.log(check(A3,B3));

// Question 4
// You are provided a four digit number N only. Your task is to print out the first digit of that 
// number. 
// Note: You have to complete First_Digit function. No need to take any input. 

function First_Digit(N1)
{
          return N1/1000;
}

let N1 = 4257
console.log(First_Digit(N1));

// Question 5
// You are provided a four digit number N only. Your task is to print out the last digit of that 
// number. 
// Note: You have to complete Last_Digit function. No need to take any input. 
function last_Digit(N)
{
          return N%10;
}

let N = 4257

console.log(last_Digit(N));


// Question 6
// You are provided with two numbers A� and B� where A� as divisor and B� as dividend.Your 
// task is find the remainder. 
// Note: You have to complete Find_the_remainder function. No need to take any input. 

function Find_the_remainder(A4,B4){
          return A4%B4;
}

let A4 =9;
let B4 =2;
console.log(Find_the_remainder(A4,B4));


// Question 7
// You are provided with two numbers A� and B�. Your task is to multiply these two numbers. 
// Note: You have to complete Multiply_two_number function. No need to take any input.

function Multiply_two_number(A5,B5){
          return A5*B5;
}
let A5 = 2;
let B5 = 5;

console.log(Multiply_two_number(A5,B5));


// Question 8
// Shyam has got his marks in three subjects as A�, B�, and C� (out of 100).Write a program to 
// calculate his total marks and his average. 
// Note: You have to complete Sum and Average functions. No need to take any input. 

function Sum(A2,B2,C){
          return A2+B2+C;
}
function Average(A2,B2,C){
          return ((A2+B2+C)/3);
}

let A2=50;
let B2=20;
let C=100;

console.log(Sum(A,B,C))
console.log(Average(A,B,C))