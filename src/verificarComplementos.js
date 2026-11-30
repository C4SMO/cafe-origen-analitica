
const assert = require("node:assert/strict");

const catalogo = require("./catalogo.js");
const ventas = require("./datos.js");
const generarVentas = require("./generador.js");

const {
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico
} = require("./analitica.js");


// ========================================
// COMBOS DE REGALO
// ========================================

console.log("\n--- COMBOS DE REGALO ---");

const valores = [87000, 61000, 10000];

for (const valor of valores) {

    const original = comboRegalo(catalogo, valor);
    const optimizado = comboRegaloMap(catalogo, valor);

    assert.equal(original === null, optimizado === null);

    if (optimizado !== null) {
        assert.equal(
            optimizado[0].precio + optimizado[1].precio,
            valor
        );

        assert.notEqual(
            optimizado[0].producto,
            optimizado[1].producto
        );
    }

    console.log(
        `\nTarjeta: $${valor.toLocaleString("es-CO")}`
    );

    if (optimizado) {
        console.table(optimizado);
    } else {
        console.log("No existe combinación");
    }

    console.log("OK");
}

assert.notEqual(comboRegaloMap(catalogo, 87000), null);
assert.notEqual(comboRegaloMap(catalogo, 61000), null);
assert.equal(comboRegaloMap(catalogo, 10000), null);


// ========================================
// PRODUCTOS ESTRELLA
// ========================================

console.log("\n--- PRODUCTOS ESTRELLA POR CIUDAD ---");

const estrellas = productoEstrellaPorCiudad(ventas);

console.table(estrellas);

assert.deepEqual(estrellas, {
    "Medellín": {
        producto: "Origen Huila 500 g",
        frecuencia: 2
    },
    "Bogotá": {
        producto: "Origen Nariño 250 g",
        frecuencia: 3
    },
    "Cali": {
        producto: "Prensa francesa",
        frecuencia: 1
    },
    "Pereira": {
        producto: "Origen Huila 500 g",
        frecuencia: 1
    }
});


// ========================================
// PRIMER CLIENTE ÚNICO
// ========================================

console.log("\n--- PRIMER CLIENTE ÚNICO ---");

const cliente = primerClienteUnico(ventas);

console.log("Cliente:", cliente);

assert.equal(cliente, "C04");


// ========================================
// CASOS BORDE
// ========================================

console.log("\n--- CASOS BORDE ---");

assert.equal(comboRegalo([], 87000), null);

assert.equal(comboRegaloMap([], 87000), null);

assert.equal(
    comboRegaloMap([catalogo[0]], 52000),
    null
);

assert.deepEqual(productoEstrellaPorCiudad([]), {});

assert.equal(primerClienteUnico([]), null);

assert.equal(
    primerClienteUnico([ventas[0]]),
    "C01"
);

assert.equal(
    primerClienteUnico([ventas[0], ventas[0]]),
    null
);

console.log("OK: arreglos vacíos y casos borde");


// Probar dos productos distintos con el mismo precio

const mismoPrecio = [
    { producto: "Producto A", precio: 10000 },
    { producto: "Producto B", precio: 10000 }
];

assert.deepEqual(
    comboRegaloMap(mismoPrecio, 20000),
    mismoPrecio
);

console.log("OK: productos distintos con igual precio");


// ========================================
// MEDICIÓN DE RENDIMIENTO
// ========================================

console.log("\n--- PRUEBA CON 100000 VENTAS ---");

const datos = generarVentas(100000);

console.time("Producto estrella");
productoEstrellaPorCiudad(datos);
console.timeEnd("Producto estrella");

console.time("Primer cliente único");
primerClienteUnico(datos);
console.timeEnd("Primer cliente único");

console.log("\nTODAS LAS PRUEBAS SUPERADAS");
