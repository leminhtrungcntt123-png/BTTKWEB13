function giaithua(n){
    if(n<0) return -1;
    if(n==0) return 1;
    return n*giaithua(n-1);
}
function tinhgiaithua(){
    let n=parseInt(prompt("nhap n:"));
    let kq=giaithua(n);
    alert("giai thua cua "+n+" la: "+kq);
}