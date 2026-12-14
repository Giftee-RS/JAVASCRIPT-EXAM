// accept a number and find :
// total number of digits   
// sum of all digits
// product of all digits

let num=1234;
let output=''
let sum=0;
let prod=1
let count=0
while(num>0){
    let lastDigit=num%10
    output+=lastDigit
    sum+=lastDigit
    prod*=lastDigit
    num=Math.floor(num/10)
    count++
}
console.log(count)
console.log(sum)
console.log(prod)

