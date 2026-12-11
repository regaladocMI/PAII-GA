// Ejercicio 1 - Variables y tipos de datos
const nombre = "Reiner Alexander"
const apellido = "Regalado Cabrera"

// La edad y la mascota son datos de ejemplo.
const edad = 20
const tieneMascota = false

console.log("Nombre:", nombre, "| Tipo:", typeof nombre)
console.log("Apellido:", apellido, "| Tipo:", typeof apellido)
console.log("Edad:", edad, "| Tipo:", typeof edad)
console.log("¿Tiene mascota?", tieneMascota, "| Tipo:", typeof tieneMascota)

// Ejercicio 2 - Algoritmo simple con datos ingresados
let nombreIngresado = prompt("Escribe tu nombre")
let apellidoIngresado = prompt("Escribe tus apellidos")
let edadIngresada = prompt("Escribe tu edad")

let nombreCompleto = nombreIngresado + " " + apellidoIngresado
let edadProxima = Number(edadIngresada) + 1

console.log("Hola, " + nombreCompleto)
console.log("En tu próximo cumpleaños tendrás " + edadProxima + " años")

// Ejercicio 3 - Función con varios parámetros
function saludar(nombre, apellido, serieFavorita) {
    return "Hola, " + nombre + " " + apellido + ", tu serie favorita es " + serieFavorita
}

// La serie es un ejemplo.
let mensaje = saludar(nombre, apellido, "Stranger Things")
console.log(mensaje)

// Ejercicio 4 - Uso del valor retornado
function contarCaracteres(nombre) {
    return nombre.length
}

let resultado = contarCaracteres("Ana")
console.log(resultado)

// Ejercicio 5 - Calcular el total de la venta con IGV
const igv = 0.18
let totalVenta

function calcularTotalVenta(monto, tasaIgv) {
    return monto + monto * tasaIgv
}

totalVenta = calcularTotalVenta(100, igv)
console.log("Total de la venta: S/ " + totalVenta)

// Ejercicio 6 - Seleccionar elementos del DOM
let titulo = document.querySelector("h1")
let parrafo = document.querySelector("#instrucciones")

console.log(titulo)
console.log(parrafo)
console.log(titulo.textContent)
