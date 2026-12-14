// check a number is palindrome
let num=121;
let temp=num
let output=''
while(num>0){
    let lastDigit=num%10
    output+=lastDigit
    num=Math.floor(num/10)
}
temp==output?console.log('is palindrome'):console.log('not palindrome');

