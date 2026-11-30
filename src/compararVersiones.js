
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { performance } = require("node:perf_hooks");
const { execFileSync, spawnSync } = require("node:child_process");

const generarVentas = require("./generador.js");
const catalogo = require("./catalogo.js");
const a = require("./analitica.js");

const raiz = path.join(__dirname, "..");
const rutaInforme = path.join(raiz, "RENDIMIENTO.md");

function git(...args) {
    return execFileSync("git", args, {
        cwd: raiz,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "pipe"]
    }).trim();
}

// Localizar la versión histórica
function encontrarV01() {

    if (process.argv[2]) {
        return git("rev-parse", "--verify", process.argv[2] + "^{commit}");
    }

    try {
        return git("rev-parse", "--verify", "v0.1^{commit}");
    } catch {
        const commit = git(
            "log",
            "--all",
            "--format=%H",
            "--grep=entrega motor de analitica Cafe Origen v0.1",
            "-1"
        );

        if (!commit) {
            throw new Error(
                "No se encontró v0.1. Indica su commit como argumento."
            );
        }

        return commit;
    }
}

function mediana(valores) {
    valores.sort((x, y) => x - y);
    return valores[Math.floor(valores.length / 2)];
}

// Medir una función sin impresión por consola
function medirFuncion(fn, repeticiones = 1) {

    fn();

    const tiempos = [];

    for (let i = 0; i < 3; i++) {
        const inicio = performance.now();

        for (let j = 0; j < repeticiones; j++) {
            fn();
        }

        tiempos.push(
            (performance.now() - inicio) / repeticiones
        );
    }

    return mediana(tiempos);
}

// Medir la ejecución completa de un proceso Node.js
function medirProceso(archivo, carpeta) {

    const inicio = performance.now();

    const proceso = spawnSync(
        process.execPath,
        [archivo],
        {
            cwd: carpeta,
            encoding: "utf8",
            timeout: 30000,
            maxBuffer: 10 * 1024 * 1024
        }
    );

    const tiempo = performance.now() - inicio;

    if (proceso.error || proceso.status !== 0) {
        throw new Error(
            proceso.error?.message ||
            proceso.stderr ||
            "Error ejecutando el reporte"
        );
    }

    if (/\b(NaN|undefined|Infinity)\b/.test(proceso.stdout)) {
        throw new Error("El reporte contiene valores incorrectos.");
    }

    return tiempo;
}

if (!fs.existsSync(rutaInforme)) {
    throw new Error(
        "Primero genera el informe RENDIMIENTO.md de la v0.2."
    );
}

const referencia = encontrarV01();

console.log("Commit utilizado como v0.1:", referencia);

const temporal = fs.mkdtempSync(
    path.join(os.tmpdir(), "cafe-benchmark-")
);

const carpetaV01 = path.join(temporal, "v01");
const carpetaV10 = path.join(temporal, "v10");

fs.mkdirSync(carpetaV01);
fs.mkdirSync(carpetaV10);

const resultados = [];
let datos10k;
let datos100k;

try {

    // Recuperar los archivos originales desde Git
    for (const archivo of ["analitica.js", "reporte.js"]) {

        const contenido = git(
            "show",
            `${referencia}:src/${archivo}`
        );

        fs.writeFileSync(
            path.join(carpetaV01, archivo),
            contenido
        );
    }

    // Copiar los archivos de la versión actual
    for (const archivo of [
        "analitica.js",
        "reporte.js",
        "generador.js",
        "catalogo.js",
        "ventasDiarias.js"
    ]) {

        fs.copyFileSync(
            path.join(__dirname, archivo),
            path.join(carpetaV10, archivo)
        );
    }

    // Ejecutar v1.0 con exactamente los mismos datos
    fs.writeFileSync(
        path.join(carpetaV10, "ejecutar.js"),
        `
        const ventas = require("./datos.js");
        const { ejecutarReporte } = require("./reporte.js");
        ejecutarReporte(ventas, true);
        `
    );

    for (const n of [10000, 100000]) {

        console.log(`\nMidiendo ambas versiones con ${n} ventas...`);

        const ventas = generarVentas(n);

        if (n === 10000) {
            datos10k = ventas;
        } else {
            datos100k = ventas;
        }

        const contenido = JSON.stringify(ventas);

        // Ambas versiones reciben datos idénticos
        for (const carpeta of [carpetaV01, carpetaV10]) {

            fs.writeFileSync(
                path.join(carpeta, "ventas.json"),
                contenido
            );

            fs.writeFileSync(
                path.join(carpeta, "datos.js"),
                'module.exports = require("./ventas.json");'
            );
        }

        const tiemposV01 = [];
        const tiemposV10 = [];

        for (let i = 0; i < 3; i++) {

            tiemposV01.push(
                medirProceso("reporte.js", carpetaV01)
            );

            tiemposV10.push(
                medirProceso("ejecutar.js", carpetaV10)
            );
        }

        const v01 = mediana(tiemposV01);
        const v10 = mediana(tiemposV10);

        resultados.push({
            ventas: n,
            v01_ms: v01.toFixed(3),
            v10_ms: v10.toFixed(3),
            limite: v10 < 5000 ? "CUMPLE" : "NO CUMPLE"
        });
    }

} finally {

    // Eliminar únicamente las copias temporales del benchmark
    fs.rmSync(temporal, {
        recursive: true,
        force: true
    });
}

console.log("\n--- COMPARACIÓN DE VERSIONES ---");

console.table(resultados);

// ========================================
// CLIENTES RECURRENTES
// ========================================

console.log("\nMidiendo clientes recurrentes...");

const original10k = medirFuncion(
    () => a.clientesRecurrentes(datos10k)
);

const set10k = medirFuncion(
    () => a.clientesRecurrentesSet(datos10k)
);

const map10k = medirFuncion(
    () => a.clientesRecurrentesMap(datos10k)
);

const set100k = medirFuncion(
    () => a.clientesRecurrentesSet(datos100k)
);

const map100k = medirFuncion(
    () => a.clientesRecurrentesMap(datos100k)
);

const recurrentes = [
    {
        ventas: 10000,
        original: original10k.toFixed(4),
        set: set10k.toFixed(4),
        map: map10k.toFixed(4)
    },
    {
        ventas: 100000,
        original: "Omitido",
        set: set100k.toFixed(4),
        map: map100k.toFixed(4)
    }
];

console.table(recurrentes);

// ========================================
// CLASIFICACIÓN DE NUEVAS FUNCIONES
// ========================================

// Simular 10000 totales diarios
const dias = datos10k.map(venta => a.valorVenta(venta));

const funciones = [
    [
        "clientesRecurrentesSet",
        "Identifica clientes recurrentes",
        "O(n) esperado",
        "O(u)",
        "Un recorrido y dos conjuntos",
        () => a.clientesRecurrentesSet(datos10k),
        1
    ],
    [
        "comprasPorCliente",
        "Cuenta compras por cliente",
        "O(n) esperado",
        "O(u)",
        "Un recorrido y un Map de frecuencias",
        () => a.comprasPorCliente(datos10k),
        1
    ],
    [
        "clientesRecurrentesMap",
        "Extrae clientes recurrentes",
        "O(n) esperado",
        "O(u)",
        "Conteo y recorrido de frecuencias",
        () => a.clientesRecurrentesMap(datos10k),
        1
    ],
    [
        "comboRegalo",
        "Busca dos precios por fuerza bruta",
        "O(p²)",
        "O(1)",
        "Compara pares del catálogo",
        () => a.comboRegalo(catalogo, 87000),
        1000
    ],
    [
        "comboRegaloMap",
        "Busca precios complementarios",
        "O(p) esperado",
        "O(p)",
        "Un recorrido y un Map de precios",
        () => a.comboRegaloMap(catalogo, 87000),
        1000
    ],
    [
        "productoEstrellaPorCiudad",
        "Encuentra el producto más frecuente",
        "O(n) esperado",
        "O(g)",
        "Agrupación por ciudad y producto",
        () => a.productoEstrellaPorCiudad(datos10k),
        1
    ],
    [
        "primerClienteUnico",
        "Encuentra el primer cliente único",
        "O(n) esperado",
        "O(u)",
        "Conteo de frecuencias y segundo recorrido",
        () => a.primerClienteUnico(datos10k),
        1
    ],
    [
        "mejorSemanaBruta",
        "Calcula ventanas desde cero",
        "O(d × k)",
        "O(1)",
        "Suma nuevamente cada bloque",
        () => a.mejorSemanaBruta(dias, 7),
        5
    ],
    [
        "mejorSemana",
        "Busca el mejor período consecutivo",
        "O(d)",
        "O(1)",
        "Reutiliza la suma anterior",
        () => a.mejorSemana(dias, 7),
        5
    ],
    [
        "parMasCercano",
        "Busca dos productos según presupuesto",
        "O(p log p)",
        "O(p)",
        "Ordenamiento y recorrido con dos punteros",
        () => a.parMasCercano(catalogo, 100000),
        1000
    ]
];

let informe = `

<!-- INICIO INFORME V1.0 -->

# Actualización de rendimiento v1.0

## Metodología

- Fecha: ${new Date().toISOString()}
- Node.js: ${process.version}
- Sistema: ${os.platform()} ${os.arch()}
- Procesador: ${os.cpus()[0]?.model ?? "No identificado"}
- Commit histórico v0.1: ${referencia}
- Tres ejecuciones por tamaño y mediana como resultado.
- Ambas versiones reciben exactamente los mismos datos.
- La generación de datos queda fuera de las mediciones comparativas.
- El tiempo incluye el inicio de Node.js, la carga de datos, los cálculos y la salida capturada.
- La memoria se clasifica mediante análisis del código.

## Comparación v0.1 vs. v1.0

| Ventas | v0.1 (ms) | v1.0 (ms) | Límite de 5 segundos |
|---:|---:|---:|---|
`;

for (const r of resultados) {
    informe += `| ${r.ventas} | ${r.v01_ms} | ${r.v10_ms} | ${r.limite} |\n`;
}

informe += `

La versión v0.1 contiene menos funcionalidades que la v1.0.
Por ello, los tiempos totales no representan una comparación
de algoritmos con trabajo idéntico.

La v0.1 todavía no incluía clientes recurrentes.
La mejora de dicho algoritmo se mide por separado.

## Optimización de clientes recurrentes

| Ventas | Original (ms) | Set (ms) | Map (ms) |
|---:|---:|---:|---:|
`;

for (const r of recurrentes) {
    informe += `| ${r.ventas} | ${r.original} | ${r.set} | ${r.map} |\n`;
}

informe += `

Mejora con Set para 10000 ventas:
${(original10k / set10k).toFixed(2)} veces.

Mejora con Map para 10000 ventas:
${(original10k / map10k).toFixed(2)} veces.

Set con 100000 ventas: ${set100k < 1000 ? "CUMPLE" : "NO CUMPLE"}.

Map con 100000 ventas: ${map100k < 1000 ? "CUMPLE" : "NO CUMPLE"}.

Se omite la versión original con 100000 ventas por su costo.

## Ampliación de la tabla de complejidades

Esta tabla complementa la clasificación histórica de la v0.2.

Variables:

- n: número de ventas.
- u: clientes distintos.
- g: combinaciones distintas de ciudad y producto.
- p: cantidad de productos.
- d: cantidad de días.
- k: tamaño de la ventana.

Las funciones de ventas y ventanas se miden con 10000 elementos.
Las funciones de catálogo se miden con los ocho productos originales.
La ventana utilizada tiene tamaño siete.

| Función | Qué hace | Tiempo | Espacio | Justificación | Tiempo medido (ms) |
|---|---|---|---|---|---:|
`;

for (const [
    nombre,
    descripcion,
    tiempo,
    espacio,
    justificacion,
    fn,
    repeticiones
] of funciones) {

    const ms = medirFuncion(fn, repeticiones);

    informe += `| ${nombre} | ${descripcion} | ${tiempo} | ${espacio} | ${justificacion} | ${ms.toFixed(6)} |\n`;
}

informe += `

## Evidencia histórica de los MiniRetos 10 y 11

Mediciones locales registradas el 30 de noviembre de 2026.

| Función | Entrada | Tiempo |
|---|---:|---:|
| productoEstrellaPorCiudad | 100000 ventas | 22.632 ms |
| primerClienteUnico | 100000 ventas | 26.467 ms |
| mejorSemanaBruta, k=7 | 100000 días | 1.1774 ms |
| mejorSemana, k=7 | 100000 días | 0.2660 ms |
| mejorSemanaBruta, k=1000 | 100000 días | 57.0346 ms |
| mejorSemana, k=1000 | 100000 días | 0.2161 ms |

## Decisiones de producción

- Clientes recurrentes: Set.
- Frecuencias de clientes: Map.
- Tarjetas regalo: búsqueda de complementos.
- Producto estrella: mapas de frecuencias.
- Primer cliente único: dos recorridos.
- Mejor semana: ventana deslizante.
- Presupuestos: ordenamiento y dos punteros.
- Consulta individual por ciudad: recorrido único.

Los algoritmos de fuerza bruta se conservan únicamente
para pruebas, comparaciones y trazabilidad.

El reporte final no utiliza clientesRecurrentes,
comboRegalo ni mejorSemanaBruta.

## Riesgos y limitaciones

El reporte final tiene crecimiento lineal esperado respecto
al volumen de ventas, considerando un catálogo fijo y
una cantidad fija de ciudades.

Los ordenamientos de productos dependen del tamaño del catálogo.

Los resultados corresponden al entorno local y no garantizan
idénticos tiempos en los servidores del marketplace.

Los datos sintéticos permiten evaluar escalabilidad,
pero no sustituyen datos reales de producción.

## Conclusión

La versión 1.0 elimina las comparaciones redundantes de los
algoritmos utilizados por el reporte de producción.

El cumplimiento del límite de cinco segundos se registra
mediante las mediciones anteriores.

<!-- FIN INFORME V1.0 -->
`;

// Conservar el informe anterior y actualizar solo el bloque v1.0
let anterior = fs.readFileSync(rutaInforme, "utf8");

const inicioMarca = anterior.indexOf(
    "<!-- INICIO INFORME V1.0 -->"
);

const finMarca = anterior.indexOf(
    "<!-- FIN INFORME V1.0 -->"
);

if (inicioMarca !== -1 && finMarca !== -1) {

    anterior =
        anterior.slice(0, inicioMarca) +
        anterior.slice(
            finMarca + "<!-- FIN INFORME V1.0 -->".length
        );
}

fs.writeFileSync(
    rutaInforme,
    anterior.trimEnd() + informe,
    "utf8"
);

console.log("\nRENDIMIENTO.md actualizado correctamente.");
