let User={
    "Name":"Max",
    "Age":"20",
}
document.writeln("Name:"+User.Name+ "<br>");
document.writeln("Age:"+User.Age+"<br>");
User.Surmane="Lee";
User.Age="30";
document.writeln("<h3>Thông tin sau khi update</h3>");
document.writeln("Name: "+User.Name+"<br>");
document.writeln("Surname: "+User.Surmane+"<br>");
document.writeln("Age: "+User.Age+"<br>");