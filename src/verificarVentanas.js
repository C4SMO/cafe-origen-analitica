
const assert = require("node:assert/strict");
const { performance } = require("node:perf_hooks");

const ventasDiarias = require("./ventasDiarias.js");
const catalogo = require("./catalogo.js");

const {
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano
} = require("./analitica.js");


// ========================================
// MEJOR SEMANA DE SEPTIEMBRE
// ========================================

console.log("\n--- MEJOR SEMANA ---");

const bruta = mejorSemanaBruta(ventasDiarias, 7);
const optimizada = mejorSemana(ventasDiarias, 7);

assert.deepEqual(bruta, optimizada);

assert.deepEqual(optimizada, {
    total: 3670,
    diaInicio: 24
});

console.log("OK: ambas versiones coinciden");

console.log("Día de inicio:", optimizada.diaInicio);
console.log("Día final:", optimizada.diaInicio + 6);

console.log(
    "Total:",
    "$" + (optimizada.total * 1000)
        .toLocaleString("es-CO")
);


// ========================================
// GENERAR 100000 DÍAS
// ========================================

const dias = [];

for (let i = 0; i < 100000; i++) {

    dias.push(
        Math.floor(Math.random() * 1000) + 100
    );
}


// ========================================
// MEDIR RENDIMIENTO
// ========================================

function medir(nombre, fn) {

    // Calentamiento
    fn();

    const tiempos = [];

    for (let i = 0; i < 3; i++) {

        const etiqueta = `${nombre} - prueba ${i + 1}`;

        console.time(etiqueta);

        const inicio = performance.now();

        fn();

        tiempos.push(performance.now() - inicio);

        console.timeEnd(etiqueta);
    }

    tiempos.sort((a, b) => a - b);

    return tiempos[1];
}


console.log("\n--- PRUEBA CON 100000 DÍAS ---");

const resultados = [];

// Comparar una ventana fija y otra más grande
for (const k of [7, 1000]) {

    assert.deepEqual(
        mejorSemanaBruta(dias, k),
        mejorSemana(dias, k)
    );

    const tiempoBruta = medir(
        `Fuerza bruta k=${k}`,
        () => mejorSemanaBruta(dias, k)
    );

    const tiempoOptimizada = medir(
        `Ventana deslizante k=${k}`,
        () => mejorSemana(dias, k)
    );

    resultados.push({
        dias: dias.length,
        ventana: k,
        bruta_ms: tiempoBruta.toFixed(4),
        optimizada_ms: tiempoOptimizada.toFixed(4),
        mejora: (
            tiempoBruta / tiempoOptimizada
        ).toFixed(2) + "x"
    });
}

console.table(resultados);

console.log("OK: resultados equivalentes");


// ========================================
// DOS PUNTEROS
// ========================================

console.log("\n--- PRESUPUESTOS CORPORATIVOS ---");

const estadoOriginal = JSON.stringify(catalogo);

const presupuestos = [100000, 140000, 40000];

for (const presupuesto of presupuestos) {

    const par = parMasCercano(catalogo, presupuesto);

    console.log(
        "\nPresupuesto:",
        "$" + presupuesto.toLocaleString("es-CO")
    );

    if (par === null) {

        console.log("No existe combinación");

    } else {

        console.table(par.productos);

        console.log(
            "Total:",
            "$" + par.total.toLocaleString("es-CO")
        );

        console.log(
            "Saldo:",
            "$" + (presupuesto - par.total)
                .toLocaleString("es-CO")
        );

        assert.ok(par.total <= presupuesto);

        assert.notEqual(
            par.productos[0].producto,
            par.productos[1].producto
        );
    }
}

assert.equal(
    parMasCercano(catalogo, 100000).total,
    97000
);

assert.equal(
    parMasCercano(catalogo, 140000).total,
    140000
);

assert.equal(
    parMasCercano(catalogo, 40000),
    null
);

assert.equal(
    JSON.stringify(catalogo),
    estadoOriginal
);

console.log("OK: presupuestos y catálogo original");


// ========================================
// CASOS BORDE
// ========================================

console.log("\n--- CASOS BORDE ---");

for (const fn of [mejorSemanaBruta, mejorSemana]) {

    assert.equal(fn([], 7), null);

    assert.equal(fn([100, 200], 7), null);

    assert.equal(fn([100, 200], 0), null);

    assert.equal(fn([100, 200], 1.5), null);

    assert.deepEqual(fn([100], 1), {
        total: 100,
        diaInicio: 1
    });

    assert.deepEqual(fn([100, 100, 100], 2), {
        total: 200,
        diaInicio: 1
    });
}

assert.equal(parMasCercano([], 100000), null);

assert.equal(
    parMasCercano([catalogo[0]], 100000),
    null
);

console.log("OK: casos borde");


// ========================================
// TABLA MARKDOWN PARA LA BITÁCORA
// ========================================

console.log("\n--- COPIAR EN BITACORA.MD ---");

console.log(
    "| Días | k | Bruta (ms) | Ventana (ms) | Mejora |"
);

console.log(
    "|---:|---:|---:|---:|---:|"
);

for (const r of resultados) {

    console.log(
        `| ${r.dias} | ${r.ventana} | ${r.bruta_ms} | ${r.optimizada_ms} | ${r.mejora} |`
    );
}

console.log("\nTODAS LAS PRUEBAS SUPERADAS");
