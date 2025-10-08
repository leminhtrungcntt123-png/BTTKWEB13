 let years;
let budget=1000000000;//1 ty
let rate=0.015;
function profit(budget,rate,years){
    for(let i=1;i<=years;i++){
        budget+=budget*rate;
    }
    return budget;
}
function show(){
    years=parseInt(prompt("nhap so nam:"));
    let totalmoney=profit(budget,rate,years);
    alert("sau "+years+" nam, so tien la:"+totalmoney.toLocaleString() + " VND");
}

