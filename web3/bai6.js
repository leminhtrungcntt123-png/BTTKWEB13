let a=parseInt(prompt("Enter number a:"));
let b=parseInt(prompt("Enter number b:"));
let c=parseInt(prompt("Enter number c:"));
let delta=b*b-4*a*c;
if(delta<0){
    document.writeln("Phương trình vô nghiệm");
}
else if(delta==0){
    let x=-b/(2*a);
     document.writeln("Phương trình có nghiệm kép x1=x2="+x);
}
else{
    let x1=(-b+Math.sqrt(delta))/(2*a);
    let x2=(-b-Math.sqrt(delta))/(2*a);
     document.writeln("Phương trình có hai nghiệm phân biệt:");
     document.writeln("x1="+x1);
     document.writeln("x2="+x2);
}
