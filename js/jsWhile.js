/*
    ESTRUCTURA REPETITIVA WHILE
    ===========================

    Lo usamos cuando no conocemos el numero de repeticiones. Se repite si el resultado de la condicion es TRUE. 
    Vamos a imprimir los numero desde el 10 hasta el 0 
*/
/*
let i=10;

while (i>=0) {
    document.write(i);
    document.write("<br>")
    i--;
}
*/
/*
programa que nos permita ingresar varios numeros y termine cuando ingreso el valor 0. debe mostrar en pantalla la cantidad de numero pares e impares que ingresaron. Use solo WHILE
*/
let p=0;
let i=0;
let numero = parseFloat(prompt("Ingrese un numero..."));
while (numero !== 0) {

    if ((numero%2)==0) {
        p ++;
    } else {
        i++;
    }
}
document.write("los numero pares son:"+ i);
document.write("su numero es impar");