var year=2024;
var flag=0;
if(year%4===0 && year%100!=0 || year%400===0){
    flag=1;
}
if(flag===1){
    document.write(year+" is a leap year");
}
else{
    document.write(year+" is not a leap year");
}