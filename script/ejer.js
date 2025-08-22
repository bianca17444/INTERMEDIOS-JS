// ejercicio 23 

let carrito
carrito = []

carrito.push({ id: 1, nombre: "remera", precio: 5000 })
console.log("carrito despues de agregar remera:", carrito)

carrito.push({ id: 2, nombre: "pantalon", precio: 8000 })
console.log("carrito despues de agregar pantalon:", carrito)

carrito.push({ id: 3, nombre: "zapatillas", precio: 15000 })
console.log("carrito despues de agregar zapatillas:", carrito)

carrito.pop()
console.log("carrito después de quitar el ultimo producto:", carrito)


// ejercicio 24 – map()

let productos
productos = [
    { nombre: "notebook", precio: 200000 },
    { nombre: "celular", precio: 150000 },
    { nombre: "tablet", precio: 100000 }
]

let productosConIVA
productosConIVA = productos.map(p => {
    return { ...p, precioConIVA: p.precio * 1.21 }
})

console.log("productos originales:", productos)
console.log("productos con IVA:", productosConIVA)


// ejercicio 25 – filter()

let peliculas
peliculas = [
    { titulo: "Toy Story", edadMinima: 0 },
    { titulo: "Avengers", edadMinima: 13 },
    { titulo: "Deadpool", edadMinima: 18 }
]

let aptas
aptas = peliculas.filter(p => p.edadMinima <= 13)

console.log("peliculas aptas:", aptas)


// ejercicio 26 – find()

let usuarios
usuarios = [
    { id: 1, nombre: "ana", email: "ana@mail.com" },
    { id: 2, nombre: "juan", email: "juan@mail.com" },
    { id: 3, nombre: "luisa", email: "luisa@mail.com" }
]

let usuarioEncontrado
usuarioEncontrado = usuarios.find(u => u.id === 3)

console.log("usuario encontrado:", usuarioEncontrado)


// ejercicio 27 – filter() + map()

let productos2
productos2 = [
    { nombre: "televisor", precio: 9000 },
    { nombre: "notebook", precio: 12000 },
    { nombre: "celular", precio: 15000 }
]

let productosCaros
productosCaros = productos2.filter(p => p.precio > 10000)

let productosConDescuento
productosConDescuento = productosCaros.map(p => {
    return { ...p, precioConDescuento: p.precio * 0.9 }
})

console.log("productos caros con descuento:", productosConDescuento)


// ejercicio 28 – length

let nombreUsuario
nombreUsuario = prompt("ingrese su nombre:")

if (nombreUsuario.length >= 3) {
    console.log("nombre valido")
} else {
    console.log("el nombre es demasiado corto")
}


// ejercicio 29 – mayúsculas y minúsculas

let texto
texto = prompt("ingrese un texto:")

if (texto.toLowerCase() === "javascript") {
    console.log("encontrado")
} else {
    console.log("no encontrado")
}


// ejercicio 30 – replaceAll()

let comentario
comentario = prompt("escriba un comentario:")

let comentarioCensurado
comentarioCensurado = comentario.replaceAll("tonto", "****")

console.log("comentario censurado:", comentarioCensurado)


// ejercicio 31 – new Date()

let hoy
hoy = new Date()

let dia
let mes
let anio

dia = hoy.getDate()
mes = hoy.getMonth() + 1   // porque enero = 0
anio = hoy.getFullYear()

console.log("hoy es " + dia + "/" + mes + "/" + anio)


// ejercicio 32 – diferencia de fechas

let hoy2
let concierto
let diferencia
let diasFaltantes

hoy2 = new Date()
concierto = new Date("2025-12-20")

diferencia = concierto - hoy2
diasFaltantes = Math.ceil(diferencia / (1000 * 60 * 60 * 24))

console.log("faltan " + diasFaltantes + " dias para el concierto")