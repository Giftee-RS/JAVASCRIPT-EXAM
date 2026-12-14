// 15 14 13 12 
// 11 10 9
// 8  7  
// 6
 let num=15
 for(i=4;i>=1;i--){
    let rowStr=''
    for(j=1;j<=i;j++)
    {
      rowStr+=num
      num--
    }
    console.log(rowStr)
 }

