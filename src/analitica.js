function valorVenta(venta) {
    if (!venta) {
        return 0;
    }

    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}

function unidadesVendidas(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            unidades += venta.cantidad;
        }
    }

    return unidades;
}

function ventaMayor(ventas) {
    let mayor = null;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            if (mayor === null ||
                valorVenta(venta) > valorVenta(mayor)) {

                mayor = venta;
            }
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            contador++;
        }
    }

    if (contador === 0) {
        return 0;
    }

    return totalVendido(ventas) / contador;
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;

    const ciudadBuscada = ciudad.trim().toLowerCase();

    for (const venta of ventas) {
        const ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada && venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}

// Total vendido mediante métodos de arreglo
function totalVendidoM(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0)
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}


// Unidades vendidas mediante métodos de arreglo
function unidadesVendidasM(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0)
        .map(venta => venta.cantidad)
        .reduce((total, cantidad) => total + cantidad, 0);
}


// Ventas por ciudad mediante métodos de arreglo
function ventasPorCiudadM(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .filter(venta =>
            venta.ciudad.trim().toLowerCase() === ciudadBuscada &&
            venta.cantidad > 0
        )
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}


// Agrupación de ingresos por ciudad
function totalPorCiudad(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0)
        .reduce((grupos, venta) => {
            const nombre = venta.ciudad.trim().toLowerCase();

            const ciudad = nombre.charAt(0).toUpperCase()
                + nombre.slice(1);

            grupos[ciudad] =
                (grupos[ciudad] || 0) + valorVenta(venta);

            return grupos;
        }, {});
}


// Agrupación de unidades por producto
function unidadesPorProducto(ventas) {
    return ventas
        .filter(venta => venta.cantidad > 0)
        .reduce((grupos, venta) => {
            const producto = venta.producto;

            grupos[producto] =
                (grupos[producto] || 0) + venta.cantidad;

            return grupos;
        }, {});
}


// Ranking de productos por ingresos
function topProductosPorValor(ventas, k) {
    const agrupados = ventas
        .filter(venta => venta.cantidad > 0)
        .reduce((grupos, venta) => {
            const producto = venta.producto;

            grupos[producto] =
                (grupos[producto] || 0) + valorVenta(venta);

            return grupos;
        }, {});

    const productos = Object.entries(agrupados)
        .map(([producto, total]) => ({
            producto,
            total
        }));

    return [...productos]
        .sort((a, b) => b.total - a.total)
        .slice(0, k);
}

// Filtrar las ventas de una fecha específica
function ventasDelDia(ventas, fecha) {
    return ventas.filter(venta => venta.fecha === fecha);
}

// Total vendido instrumentado
function totalVendidoI(ventas, contador) {
    let total = 0;

    for (const venta of ventas) {
        contador.operaciones++; // Visita
        contador.operaciones++; // Comparación

        if (venta.cantidad > 0) {
            total += valorVenta(venta);
        }
    }

    return total;
}


// Venta mayor instrumentada
function ventaMayorI(ventas, contador) {
    let mayor = null;

    for (const venta of ventas) {
        contador.operaciones++; // Visita
        contador.operaciones++; // Comparación

        if (venta.cantidad > 0) {

            contador.operaciones++; // Comparación

            if (mayor === null) {
                mayor = venta;
            } else {

                contador.operaciones++; // Comparación

                if (valorVenta(venta) > valorVenta(mayor)) {
                    mayor = venta;
                }
            }
        }
    }

    return mayor;
}


// Total por ciudad instrumentado
function totalPorCiudadI(ventas, contador) {
    const grupos = {};

    for (const venta of ventas) {
        contador.operaciones++; // Visita
        contador.operaciones++; // Comparación

        if (venta.cantidad > 0) {

            const nombre = venta.ciudad
                .trim()
                .toLowerCase();

            const ciudad = nombre.charAt(0).toUpperCase()
                + nombre.slice(1);

            grupos[ciudad] =
                (grupos[ciudad] ?? 0) + valorVenta(venta);
        }
    }

    return grupos;
}


// Acceso directo de complejidad constante
function primeraVenta(ventas, contador) {
    contador.operaciones++; // Acceso directo

    return ventas[0] ?? null;
}

function clientesRecurrentes(ventas) {
    const recurrentes = [];

    for (let i = 0; i < ventas.length; i++) {
        for (let j = i + 1; j < ventas.length; j++) {

            if (ventas[i].cliente === ventas[j].cliente &&
                !recurrentes.includes(ventas[i].cliente)) {

                recurrentes.push(ventas[i].cliente);
            }
        }
    }

    return recurrentes;
}

// Versión con métodos encadenados
function totalCiudadCadena(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    return ventas
        .map(venta => ({
            ...venta,
            ciudad: venta.ciudad.trim().toLowerCase()
        }))
        .filter(venta =>
            venta.ciudad === ciudadBuscada &&
            venta.cantidad > 0
        )
        .map(venta => valorVenta(venta))
        .reduce((total, valor) => total + valor, 0);
}


// Versión optimizada con un solo recorrido
function totalCiudadUnaPasada(ventas, ciudad) {
    const ciudadBuscada = ciudad.trim().toLowerCase();

    let total = 0;

    for (const venta of ventas) {
        if (
            venta.ciudad.trim().toLowerCase() === ciudadBuscada &&
            venta.cantidad > 0
        ) {
            total += valorVenta(venta);
        }
    }

    return total;
}

// Clientes recurrentes mediante Set
function clientesRecurrentesSet(ventas) {
    const vistos = new Set();
    const recurrentes = new Set();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        }

        vistos.add(cliente);
    }

    return [...recurrentes];
}


// Frecuencia de compras mediante Map
function comprasPorCliente(ventas) {
    const compras = new Map();

    for (const venta of ventas) {
        const cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    return compras;
}


// Clientes recurrentes mediante Map
function clientesRecurrentesMap(ventas) {
    const compras = comprasPorCliente(ventas);
    const recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}

function comboRegalo(catalogo, valor) {

    for (let i = 0; i < catalogo.length; i++) {
        for (let j = i + 1; j < catalogo.length; j++) {

            if (
                catalogo[i].producto !== catalogo[j].producto &&
                catalogo[i].precio + catalogo[j].precio === valor
            ) {
                return [catalogo[i], catalogo[j]];
            }
        }
    }

    return null;
}

function comboRegaloMap(catalogo, valor) {
    const vistos = new Map();

    for (const producto of catalogo) {

        const complemento = valor - producto.precio;

        if (vistos.has(complemento)) {
            const anterior = vistos.get(complemento);

            if (anterior.producto !== producto.producto) {
                return [anterior, producto];
            }
        }

        vistos.set(producto.precio, producto);
    }

    return null;
}

function productoEstrellaPorCiudad(ventas) {
    const ciudades = new Map();

    // Contar frecuencias por ciudad
    for (const venta of ventas) {

        const nombre = venta.ciudad.trim().toLowerCase();

        const ciudad =
            nombre.charAt(0).toUpperCase() + nombre.slice(1);

        if (!ciudades.has(ciudad)) {
            ciudades.set(ciudad, new Map());
        }

        const productos = ciudades.get(ciudad);

        const frecuencia = productos.get(venta.producto) ?? 0;

        productos.set(venta.producto, frecuencia + 1);
    }

    const resultado = {};

    // Identificar el producto más frecuente
    for (const [ciudad, productos] of ciudades) {

        let estrella = null;
        let maximo = 0;

        for (const [producto, frecuencia] of productos) {

            if (frecuencia > maximo) {
                estrella = producto;
                maximo = frecuencia;
            }
        }

        resultado[ciudad] = {
            producto: estrella,
            frecuencia: maximo
        };
    }

    return resultado;
}

function primerClienteUnico(ventas) {

    const compras = comprasPorCliente(ventas);

    for (const venta of ventas) {

        if (compras.get(venta.cliente) === 1) {
            return venta.cliente;
        }
    }

    return null;
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalVendidoI,
    ventaMayorI,
    totalPorCiudadI,
    primeraVenta,
    clientesRecurrentes,
    totalCiudadCadena,
    totalCiudadUnaPasada,
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    comboRegalo,
    comboRegaloMap,
    productoEstrellaPorCiudad,
    primerClienteUnico
};