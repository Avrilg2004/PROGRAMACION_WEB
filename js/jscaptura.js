let nombre,apellido,edad,telefono;

//capturamos los datos desde teclado
nombre = prompt("Ingrese su nombre...");
nombre = nombre.toUpperCase();
apellido = prompt("Ingrese su apellido...").toUpperCase();
edad = pars(prompt("Ingrese su edad..."));
telefono =parseFloat( prompt("Ingrese su telefono..."));

document.write("Hola mi estimado(a)", nombre + " "+ apellido);
document.write("<br>");
document.write(edad +  telefono)
