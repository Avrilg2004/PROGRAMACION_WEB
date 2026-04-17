/*
OPERADORES LÓGICOS
===================
Se le pide construir un proograma que permita calcular el pago que realiza un estudiante por su matricula se sabe que si estudia Ingenieria y si esta entre los ultimos 5 ciclos (ciclos de 10) tiene un descuento del 25%; debe ingresar el monto a pagar y mostrar en la pantalla el monto del descuento
*/

let nombre;
let ciclo;
var carrera;
let descuento=0;
let paga=0;
let monto=0;

nombre = prompt("Ingrese su nombre...");
carrera = prompt("Ingrese su carrera...").toUpperCase();
ciclo = parseInt(prompt("Ingrese su ciclo..."));
paga = prompt("Ingrese su monto a pagar ...");

if (carrera== "INGENIERIA") {
    
    if (ciclo>=5 && ciclo<=10) {
        document.write("Hola ", nombre);
        document.write("<br>");
        document.write("Usted tiene un descuento");
        descuento = paga*0.25
        monto = paga - descuento
        document.write("Descuento: "+ descuento);
        document.write("<br>");
        document.write("Monto a pagar: "+ monto);
    } else {
        document.write("Monto a pagar: "+ paga);
    }
}
else
{
    document.write("Hola ", nombre);
    document.write("<br>");
    document.write("Monto a pagar: "+ paga);
}
