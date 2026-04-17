/*
ESTRUCTURAS CONDICIONALES SIMPLES
=================================
Cuando al evaluar la condicion solo ejecutan acciones si el resultado es true.

pedir la edad de una persona y nos indique si es mayor de edad o menor.

ESTRUCTURAS CONDICIONALES SIMPLES
=================================
Cuando al evaluar la condicion ejecutan acciones si el resultado es true o falso
*/

let nombre;
let edad;

nombre = prompt("Ingrese su nombre...");
edad = parseInt(prompt("Ingrese su edad..."));

if( edad>= 18)
{
    document.write("Hola "+nombre +". Usted es mayor de edad...");
}
else
{
    if (edad<18 && edad>0) {
        document.write("Hola "+nombre +". Usted es menor de edad...");
    } else {
        document.write("Hola "+nombre +". Olividaste tu edad...");
    }
    
}
