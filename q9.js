// H     H
// H     H
// H H H H
// H     H
// H     H

for(i=1;i<=5;i++){
    let rowStr=''
    for(j=1;j<=4;j++){
        if(i==3||j==1||j==4){
            rowStr+='H'
        }
        else{
            rowStr+=" "
        }
    }
    console.log(rowStr)
}