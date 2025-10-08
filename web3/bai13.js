function isprime(num){
    if(num<=1) return false;
    for (let i=2;i<=Math.sqrt(num);i++){
        if(num%i==0) return false;
    }
    return true;
}
function result(){
    let n=parseInt(prompt("nhap so nguyen n:"));
    document.writeln(" cac so nguyen to nho hon hoac bang n la: ");
    for(let i=2;i<=n;i++){
        if(isprime(i)){
            document.writeln(i+" ");}
        }
}