function updateclock(){
    let time=new Date();
    let hour= time.toLocaleTimeString("vi-VN");
    let date=time.toLocaleDateString("vi-VN");
    return `Bây giờ là ${hour} ngày ${date}`;
}
function clock(){
    let a=updateclock();

    alert (a);
}