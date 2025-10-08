function inputIntergerNum() {
    let num=parseInt(prompt("Nhập số nguyên dương:"));
    if(num>0){
        return num;
    }else{
        alert("Số bạn nhập không hợp lệ, vui lòng nhập lại!");
        return inputIntergerNum();
    }
}
function printReverseNum(){
    let result="";
    let strNum=inputIntergerNum().toString();
    for(let i=strNum.length-1;i>=0;i--){
        result+=strNum[i];
    }
    alert(result);
}