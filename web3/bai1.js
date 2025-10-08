var a=5,b=6,c=7;
var p=(a+b+c)/2;
var s=Math.sqrt(p*(p-a)*(p-b)*(p-c));
console.log("Dien tich tam giac la: "+s);
alert("Dien tich tam giac la: "+s);
document.getElementById("result").innerHTML="Dien tich tam giac la: "+s;