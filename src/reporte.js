
const { performance } = require("node:perf_hooks");

const ventasOriginales = require("./datos.js");
const generarVentas = require("./generador.js");
const catalogo = require("./catalogo.js");
const ventasDiarias = require("./ventasDiarias.js");

const a = require("./analitica.js");

function moneda(valor) {
    return "$" + valor.toLocaleString("es-CO", {
        maximumFractionDigits: 2
    }) + " COP";
}

function seccion(titulo) {
    console.log("\n" + "=".repeat(65));
    console.log(titulo);
    console.log("=".repeat(65));
}

function mostrarResumen(ventas) {
    const mayor = a.ventaMayor(ventas);

    console.log("Registros:         ", ventas.length);
    console.log("Total vendido:     ", moneda(a.totalVendido(ventas)));
    console.log("Unidades vendidas: ", a.unidadesVendidas(ventas));
    console.log("Ticket promedio:   ", moneda(a.ticketPromedio(ventas)));

    console.log(
        "Venta mayor:       ",
        mayor ? moneda(a.valorVenta(mayor)) : "Sin ventas"
    );
}

function mostrarCombo(productos) {
    if (!productos) {
        console.log("No existe combinación válida.");
        return;
    }

    console.table(productos);

    let total = 0;

    for (const producto of productos) {
        total += producto.precio;
    }

    console.log("Total:", moneda(total));
}

// Agrupar ingresos diarios de septiembre en pesos
function totalesDiarios(ventas) {
    const dias = new Array(30).fill(0);

    for (const venta of ventas) {
        if (
            venta.fecha.startsWith("2026-09-") &&
            venta.cantidad > 0
        ) {
            const dia = Number(venta.fecha.slice(-2));

            if (dia >= 1 && dia <= 30) {
                dias[dia - 1] += a.valorVenta(venta);
            }
        }
    }

    return dias;
}

function ejecutarReporte(ventas, sinteticas = false) {

    const inicio = performance.now();

    seccion("CAFÉ ORIGEN | MOTOR DE ANALÍTICA v1.0");

    console.log(
        "Fuente:",
        sinteticas ? "Ventas generadas" : "Muestra original"
    );

    // 1. Resumen general
    seccion("1. RESUMEN GENERAL");
    mostrarResumen(ventas);

    // 2. Ingresos por ciudad
    seccion("2. INGRESOS POR CIUDAD");

    console.table(a.totalPorCiudad(ventas));

    console.log(
        "Consulta optimizada Medellín:",
        moneda(a.totalCiudadUnaPasada(ventas, "Medellín"))
    );

    // 3. Ranking por unidades
    seccion("3. UNIDADES VENDIDAS POR PRODUCTO");

    const ranking = Object.entries(a.unidadesPorProducto(ventas))
        .sort((x, y) => y[1] - x[1])
        .map(([producto, unidades]) => ({
            producto,
            unidades
        }));

    console.table(ranking);

    // 4. Top 3 por ingresos
    seccion("4. TOP 3 PRODUCTOS POR INGRESOS");

    console.table(
        a.topProductosPorValor(ventas, 3)
            .map(({ producto, total }) => ({
                producto,
                ingresos: moneda(total)
            }))
    );

    // 5. Reporte diario con ventas
    seccion("5. REPORTE DIARIO | 2026-09-01");

    mostrarResumen(
        a.ventasDelDia(ventas, "2026-09-01")
    );

    // 6. Reporte diario sin ventas
    seccion("6. REPORTE DIARIO | 2026-10-01");

    mostrarResumen(
        a.ventasDelDia(ventas, "2026-10-01")
    );

    // 7. Clientes recurrentes optimizados
    seccion("7. CLIENTES RECURRENTES");

    const recurrentes = a.clientesRecurrentesSet(ventas);

    console.log("Total de recurrentes:", recurrentes.length);
    console.log(
        "Primeros 20 clientes encontrados:",
        recurrentes.slice(0, 20).join(", ") || "Ninguno"
    );

    // 8. Producto estrella
    seccion("8. PRODUCTO ESTRELLA POR CIUDAD");

    console.table(
        a.productoEstrellaPorCiudad(ventas)
    );

    // 9. Tarjetas regalo
    seccion("9. COMBO REGALO | $87.000");

    mostrarCombo(
        a.comboRegaloMap(catalogo, 87000)
    );

    // 10. Cliente para cupón
    seccion("10. CLIENTE PARA CUPÓN");

    console.log(
        "Cliente:",
        a.primerClienteUnico(ventas) ?? "Sin clientes únicos"
    );

    // 11. Mejor semana
    seccion("11. MEJOR SEMANA DE SEPTIEMBRE");

    const dias = sinteticas
        ? totalesDiarios(ventas)
        : ventasDiarias.map(valor => valor * 1000);

    const semana = a.mejorSemana(dias, 7);

    console.log(
        "Fuente:",
        sinteticas
            ? "Ingresos diarios de las ventas generadas"
            : "Totales mensuales del MiniReto 11"
    );

    if (semana) {
        console.log("Día inicial:", semana.diaInicio);
        console.log("Día final:", semana.diaInicio + 6);
        console.log("Ingresos:", moneda(semana.total));
    } else {
        console.log("No hay suficientes días.");
    }

    // 12. Presupuesto corporativo
    seccion("12. COMBO CORPORATIVO | $100.000");

    const par = a.parMasCercano(catalogo, 100000);

    if (par) {
        mostrarCombo(par.productos);
        console.log("Saldo:", moneda(100000 - par.total));
    } else {
        console.log("No existe combinación válida.");
    }

    // Fin del reporte
    const tiempo = performance.now() - inicio;

    seccion("FIN DEL REPORTE | CAFÉ ORIGEN v1.0");

    console.log(
        "Tiempo del reporte:",
        tiempo.toFixed(3) + " ms"
    );

    console.log(
        tiempo < 5000
            ? "OK: Reporte inferior a cinco segundos"
            : "ADVERTENCIA: Reporte superior al límite"
    );

    return tiempo;
}

// Ejecución desde la terminal
if (require.main === module) {

    const argumento = process.argv[2];

    if (argumento === undefined) {

        ejecutarReporte(ventasOriginales);

    } else {

        const n = Number(argumento);

        if (
            !/^[0-9]+$/.test(argumento) ||
            !Number.isSafeInteger(n) ||
            n < 0
        ) {
            console.error("Introduce un entero no negativo.");
            console.error("Ejemplo: node src/reporte.js 100000");
            process.exitCode = 1;
        } else {
            const inicio = performance.now();

            const ventas = generarVentas(n);

            ejecutarReporte(ventas, true);

            console.log(
                "Tiempo incluyendo generación:",
                (performance.now() - inicio).toFixed(3) + " ms"
            );
        }
    }
}

module.exports = { ejecutarReporte };
