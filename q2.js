// write a program  to print all amstrong nos from 1 and 1000


for (let i = 1; i <= 1000; i++) {
    let num = i;
    let sum = 0;

    while (num > 0) {
        let lastDigit = num % 10;
        sum +=lastDigit**3
        num = Math.floor(num / 10);
    }

    if (sum == i) {
        console.log(i);
    }
}




