/* Cho đối tượng HinhTru được định nghĩa như sau: HinhTru = {radius: 10 , height : 
15}. Định nghĩa đối tượng trên trong JavaScript để: 
a) In ra thông tin thể tích của đối tượng HinhTru trên. 
b) Cập nhât lại thuộc tính height = 30. In ra giá trị diện tích toàn phần của hình trụ 
lúc này.*/ 
let HinhTru = {
    radius:10,
    height:15,
}
document.write("Thể tích hình trụ là: " + (Math.PI * HinhTru.radius * HinhTru.radius * HinhTru.height) + "<br>");
document.write("cm^3"+"<br>");
HinhTru.height=30;
document.write("Diện tích toàn phần của hình trụ là: " + (2 * Math.PI * HinhTru.radius *HinhTru.height + 2*Math.PI*HinhTru.radius*HinhTru.radius) + "<br>");
document.write("cm^2");