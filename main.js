// Laboratorio JavaScript ES6+ - Coderfy
console.log("Sandbox de Coderfy listo. Comienza con el Ejercicio 1.");
let nombre;
let edad;
let ciudad;
let profesion;
let salario;
let activo;

console.log(
  `Nombre: ${nombre}, edad: ${edad}, ciudad: ${ciudad}, profesion: ${profesion}, salario: ${salario}, activo: ${activo}`,
);

let mensaje = `Hola ${nombre}`;
console.log(typeof nombre)
console.log(typeof edad)
console.log(typeof ciudad)
console.log(typeof profesion)
console.log(typeof salario)
console.log(typeof activo)

edad = 19;
activo = true;
salario = 1;

if (edad <= 18) {
  console.log("Debe de tener al menos 18 anios")
} else if (activo == false) {
  console.log("El usuario debe de estar activo")
} else if (salario <= 0) {
  console.log("No cumple con el salario")
} else {
  console.log("El usuario cumple con todas las reglas")
}

// Ejercicio 3

//function sumar(a,b){
//  resultado = a + b;
//  return resultado;
//}

//function restar(a,b){
//  resultado = a - b;
//  return resultado;
//}

//function multiplicar(a,b){
//  resultado = a * b;
//  return resultado
//}

const sumar = (a, b) => {
  resultado = a + b;
  return resultaado;
}

const restar = (a, b) => {
  resultado = a - b;
  return resultado;
}

const multiplicar = (a, b) => {
  resultado = a * b;
  return resultado;
}

const empleado = {
  nombre: "Carlos",
  presentar() {
    console.log(`Hola mi nombre es ${this.nombre}`);
  }
}

const empleado1 = {
  nombre: "Carlos",
  presentar1: () => {
    console.log(`Hola mi nombre es ${persona.nombre}`);
  }
}

// Ejercicio 4. Manipulación de Arrays
const productos = [
  { nombre: "Laptop", precio: 15000 },
  { nombre: "Mouse", precio: 350 },
  { nombre: "Teclado", precio: 800 },
  { nombre: "Monitor", precio: 4500 },
  { nombre: "Audífonos", precio: 1200 }
];

