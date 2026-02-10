

console.log("=== Bienvenido a la app ===")

// pido datos al usuario
var nombre = prompt("Como te llamas?")
var num1 = prompt("Ingresa un numero")
var num2 = prompt("Ingresa otro numero")

// los convierto a numero porque prompt devuelve texto
num1 = Number(num1)
num2 = Number(num2)

if (isNaN(num1) || isNaN(num2)) {
    console.log("No es numerico...")
}

alert("Hola " + nombre + "! testea esta app")

console.log("Numeros ingresados: " + num1 + " y " + num2)

var suma = num1 + num2
var resta = num1 - num2
var multiplicacion = num1 * num2
var division = num1 / num2

console.log("Suma: " + suma)
console.log("Resta: " + resta)
console.log("Multipicacion: " + multiplicacion)
console.log("Division: " + division)

// verificar si se puede dividir
if (num2 === 0) {
    console.log("no se puede dividir por cero!")
} else {
    console.log("la division dio: " + division)
}

let operacion = "sumar"

switch (operacion) {
    case "sumar":
        console.log("resultado: " + (num1 + num2))
        break
    case "restar":
        console.log("resultado: " + (num1 - num2))
    case "multiplicar":
        console.log("resultado: " + (num1 * num2))
        break
    default:
        console.log("no reconozco esa operacion")
}


console.log("\n--- Arreglos ---")

let numeros = [5, 12, 8, 30, 15, 42, 7]
console.log("mi array:", numeros)

// recorrer con for
console.log("numeros x2:")
for (var i = 0; i < numeros.length; i++) {
    console.log(numeros[i] * 2)
}

// while
let cont = 0
console.log("contando con while:")
while (cont <= 5) {
    console.log("va en: " + cont)
    cont++
}

// filtrar mayores que 10
let filtrados = []
for (var i = 0; i < numeros.length; i++) {
    if (numeros[i] > 10) {
        filtrados.push(numeros[i])
    }
}
console.log("mayores que 10:", filtrados)

let mayores = numeros.filter(function (n) {
    return n > 10
})
console.log("mayores con filter:", mayores)



console.log("\n--- Funciones ---")

function calcular(op, a, b) {
    switch (op) {
        case "sumar":
            return a + b
        case "restar":
            return a - b
        case "multiplicar":
            return a * b
        case "dividir":
            if (b !== 0) {
                return a / b
            } else {
                return "no se puede dividir por 0"
            }
        default:
            return "operacion invalida"
    }
}

console.log("sumar 15 + 7 = " + calcular("sumar", 15, 7))
console.log("dividir 20 / 4 = " + calcular("dividir", 20, 4))
console.log("dividir 10 / 0 = " + calcular("dividir", 10, 0))

// funcion para filtrar
function filtrarMayores(arr, limite) {
    let res = []
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > limite) {
            res.push(arr[i])
        }
    }
    return res
}

let precios = [5000, 15000, 25000, 8000, 35000]
console.log("precios mayores a 10000:", filtrarMayores(precios, 10000))

// ?
const sumarArray = (arr) => {
    let total = 0
    for (let n of arr) {
        total += n
    }
    return total
}

console.log("suma total precios: " + sumarArray(precios))

// tabla de multiplicar
function tablaMultiplicar(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i))
    }
}

console.log("tabla del 7:")
tablaMultiplicar(7)

function esPar(n) {
    if (n % 2 == 0) {
        return true
    }
}

console.log("5 es par?", esPar(5))
console.log("8 es par?", esPar(8))


console.log("\n--- Objetos ---")

function crearPersona(nombre, edad, ciudad) {
    return {
        nombre: nombre,
        edad: edad,
        ciudad: ciudad,
        mostrarInfo: function () {
            return this.nombre + " tiene " + this.edad + " años y vive en " + this.ciudad
        }
    }
}

let persona1 = crearPersona("Matías", 22, "Valparaíso")
let persona2 = crearPersona("Javiera", 20, "Santiago")
let persona3 = crearPersona("Diego", 25, "Concepción")

console.log(persona1.mostrarInfo())
console.log(persona2.mostrarInfo())
console.log(persona3.mostrarInfo())

let personas = [persona1, persona2, persona3]

personas.forEach(function (p) {
    console.log("- " + p.nombre + ", " + p.edad + " años")
})

// arreglo de productos
let productos = [
    { nombre: "Completo", precio: 2500, tipo: "comida" },
    { nombre: "Bebida", precio: 1500, tipo: "bebida" },
    { nombre: "Sopaipilla", precio: 500, tipo: "comida" },
    { nombre: "Café", precio: 2000, tipo: "bebida" },
]

console.log("\nproductos:")
for (let i = 0; i < productos.length; i++) {
    console.log(productos[i].nombre + " - $" + productos[i].precio)
}

// solo la comida
let comida = productos.filter(function (p) {
    return p.tipo === "comida"
})

console.log("\nsolo comida:")
comida.forEach(function (c) {
    console.log("- " + c.nombre + ": $" + c.precio)
})

// sacar los precios con map
let todosPrecios = productos.map(function (p) {
    return p.precio
})
console.log("precios:", todosPrecios)

// total
let totalProductos = 0
for (let i = 0; i < todosPrecios.length; i++) {
    totalProductos = totalProductos + todosPrecios[i]
}
console.log("total: $" + totalProductos)


console.log("\n--- resumen ---")

function hacerResumen(nums, lim) {
    let filtrados = filtrarMayores(nums, lim)
    let total = sumarArray(filtrados)
    let promedio = total / filtrados.length

    console.log("numeros mayores a " + lim + ":", filtrados)
    console.log("suma:", total)
    console.log("promedio: " + promedio)

    return {
        filtrados: filtrados,
        suma: total,
        promedio: promedio
    }
}

let datosFinales = {
    numeros: [10, 25, 30, 5, 15, 40],
    limite: 20
}

let resultado = hacerResumen(datosFinales.numeros, datosFinales.limite)
console.log("resultado:", resultado)

console.log("aca estoy")

console.log("\naplicacion terminada")
