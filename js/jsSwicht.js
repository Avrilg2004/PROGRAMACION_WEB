/*
    ESTRUCTURA CONDICIONAL MULTIPLE
    ===============================

    Evalua los posibles valores que puede tener una variable

    Se incresara un valor del 1 al 3 y nos dira si el estudiante esta en INICIAL, PRIMARIA o SECUNDARIA



let nivel;

nivel = parseInt(prompt("Ingrese un número del 1 - 3"));

switch (nivel) {
    case 1:
        document.write("El estudiante esta en INICIAL...")
        break;
    case 2:
        document.write("El estudiante esta en PRIMARIA...")
        break;
    case 3:
        document.write("El estudiante esta en SECUNDARIA...")
        break;
    default:
        document.write("Ingresó un valor incorrecto");
        break;
}
        */

/*
Construir un progrmaa que permita ingresar el monto total a pagar. si el cliente paga con tarjeta, se incrementa un 5% del total, si paga en efectivo tiene el 10% de descuento y si paga con transferencia no tiene ninguna opcion
se debe ingresar el tipo de pago en text: TARJETA, TRNASFERENCIA, 
*/
let monto = parseFloat(prompt("Ingrese el total a pagar"));

let tipo_pago = prompt("Ingrese el tipo de pago (EFECTIVO/TARJETA/TRANSFERENCIA)").toLocaleUpperCase();
switch (tipo_pago) {
    case "EFECTIVO":
        document.write("El total a pagar es = ",(monto * 0.9));
        document.write("<br>");
        document.write("El descuento es = ",(monto * 0.1));
        break;

    case "TARJETA":
        document.write("El total a pagar es = ",(monto * 1.05));
        document.write("<br>");
        document.write("El aumento es = ",(monto * 0.05));
        break;

    case "TRANSFERENCIA":
        document.write("El total a pagar es = ",(monto));
        break;
    default:
        document.write("Ingreso un valor incorrecto...");
        break;
}