/*
Incremento variable de manera automatica
*/
let i = 0, e=0;

document.write("El valor de i = ",i++);
document.write("<br>");
document.write("El valor de e = ",++e);
document.write("<br>");
document.write("El valor de i = ",i);
document.write("<br>");

let c = 0;

document.write("El valor de c es: " + c);
document.write("<br>");
c += 5;// c = c+5
document.write("El valor de c es: " + c);
document.write("<br>");

let valor = parseInt(prompt("Ingrese un número..."))
c += valor;
document.write("El valor de c es: " + c);