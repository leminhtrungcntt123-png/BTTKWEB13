let bin= parseInt(prompt("Enter a binary number: ")).toString();
let dec=0;
for(let i=0;i<bin.length;i++){
    let bit=Number(bin[i]);
    let j=bin.length-1-i;
        dec+=bit*Math.pow(2,j);

}
document.write(dec);