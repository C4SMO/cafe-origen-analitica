# Café Origen Analítica

Motor de analítica de ventas desarrollado con JavaScript y Node.js para Café Origen.

## Versión 0.1 — En desarrollo

El proyecto busca responder preguntas de negocio mediante el procesamiento de arreglos de objetos.

## Estructura

- `src/datos.js`: historial de ventas.
- `src/analitica.js`: funciones de análisis.
- `src/explorar.js`: exploración de datos.
- `bitacora.md`: documentación técnica y decisiones.

## Tecnologías

- JavaScript
- Node.js
- CommonJS
- Git y GitHub

## Ejecución

Desde la raíz del proyecto:

`node src/explorar.js`


## MiniReto 2 — Indicadores de negocio

Se implementaron seis funciones de análisis mediante ciclos manuales:

- `valorVenta()`
- `totalVendido()`
- `unidadesVendidas()`
- `ventaMayor()`
- `ticketPromedio()`
- `ventasPorCiudad()`

Se aplicaron los patrones contador, acumulador y máximo, incluyendo el manejo de arreglos vacíos y la normalización de ciudades.

### Ejecutar las pruebas

`node src/pruebas.js`


## MiniReto 3 — Métodos de arreglos y rankings

Se incorporaron versiones de los indicadores mediante map, filter y reduce, junto con nuevas funciones de agrupación y clasificación.

### Nuevas funcionalidades

- Total vendido mediante métodos de arreglo.
- Unidades vendidas mediante métodos de arreglo.
- Ingresos por ciudad.
- Agrupación de unidades por producto.
- Ranking de productos por ingresos.
- Verificación de equivalencia entre algoritmos.
- Comprobación de integridad de los datos originales.

### Ejecutar las verificaciones

`node src/verificar.js`





# Café Origen — Motor de Analítica

**Versión:** v0.1  
**Agencia:** Nodo Digital

## Descripción

Motor de analítica de ventas desarrollado con JavaScript y Node.js para Café Origen, una tostadora de café de especialidad de Medellín.

El proyecto permite transformar registros de ventas en indicadores de negocio mediante ciclos manuales, métodos de arreglos, agrupaciones y rankings.

## Preguntas de negocio

- ¿Cuánto dinero se vendió en total?
- ¿Cuántas unidades se vendieron?
- ¿Cuál fue la venta de mayor valor?
- ¿Cuál es el ticket promedio?
- ¿Qué ciudad genera más ingresos?
- ¿Cuál es el producto más vendido por unidades?
- ¿Cuáles son los tres productos que generan mayores ingresos?
- ¿Cuáles son los indicadores de una fecha determinada?

## Tecnologías

- JavaScript
- Node.js
- CommonJS
- Git
- GitHub

## Estructura del proyecto

| Archivo | Responsabilidad |
|---|---|
| src/datos.js | Historial de ventas |
| src/analitica.js | Funciones de análisis |
| src/explorar.js | Exploración de registros |
| src/pruebas.js | Pruebas de indicadores |
| src/verificar.js | Equivalencia entre algoritmos |
| src/depurar.js | Reproducción y corrección de errores |
| src/reporte.js | Reporte final de negocio |
| bitacora.md | Documentación y decisiones técnicas |

## Ejecución

Clonar el repositorio:

`git clone https://github.com/C4SMO/cafe-origen-analitica.git`

Ingresar al proyecto:

`cd cafe-origen-analitica`

Ejecutar el reporte:

`node src/reporte.js`

No requiere instalar dependencias externas.

## Pruebas

- Exploración: `node src/explorar.js`
- Indicadores: `node src/pruebas.js`
- Equivalencia: `node src/verificar.js`
- Depuración: `node src/depurar.js`

## Calidad de los datos

El motor normaliza los nombres de las ciudades, conserva los registros originales, excluye las cantidades iguales a cero de los indicadores de ventas efectivas y evita las divisiones entre cero.

## Historial de desarrollo

- MiniReto 1: Modelado y exploración.
- MiniReto 2: Indicadores mediante ciclos manuales.
- MiniReto 3: Métodos de arreglos, agrupaciones y rankings.
- MiniReto 4: Integración, depuración y reporte final.

## Estado del proyecto

Versión v0.1 — Motor de analítica por consola.



## MiniReto 5 — Análisis de algoritmos

Se incorporó un generador de ventas sintéticas y funciones instrumentadas para analizar el crecimiento del número de operaciones mediante la notación Big O.

### Nuevos módulos

- `src/generador.js`: generación de historiales de ventas.
- `src/medir.js`: medición y comparación de operaciones.

### Ejecutar las mediciones

`node src/medir.js`

Se analizan conjuntos de 100, 1000, 10000 y 100000 registros.

Estado: v0.2 en desarrollo.



## MiniReto 6 — Diagnóstico de algoritmos cuadráticos

Se incorporó un análisis de rendimiento de la función clientesRecurrentes, evaluando el costo de los ciclos anidados y las búsquedas mediante includes.

### Ejecutar mediciones

`node src/medirRecurrentes.js`

Se analizan conjuntos de 1000, 2000, 4000, 8000 y 16000 ventas.

### Prueba adicional

`node src/medirRecurrentes.js --100k`

La prueba adicional solamente se ejecuta cuando el tiempo estimado es inferior a dos minutos.

El algoritmo original se conserva como referencia para futuras optimizaciones.


## MiniReto 7 — Complejidad espacial

Se compararon dos implementaciones para calcular los ingresos por ciudad:

- `totalCiudadCadena`: tiempo O(n), espacio O(n).
- `totalCiudadUnaPasada`: tiempo O(n), espacio O(1).

Se seleccionó la implementación de recorrido único como alternativa preferida para entornos con memoria limitada.

### Ejecutar la comparación

## Versión v0.2 — Análisis de rendimiento

Esta versión incorpora herramientas para evaluar la eficiencia temporal y espacial del motor de analítica mediante la notación Big O.

### Nuevas funcionalidades

- Generación de historiales de ventas sintéticos.
- Instrumentación y conteo de operaciones.
- Medición de algoritmos con ciclos anidados.
- Comparación de complejidad espacial.
- Proyecciones de rendimiento.
- Identificación de riesgos y planificación de optimizaciones.

### Ejecutar las mediciones

- `node src/medir.js`
- `node src/medirRecurrentes.js`
- `node src/medirMemoria.js`

### Generar el informe técnico

`node src/generarRendimiento.js`

### Documentación

- [Informe de rendimiento](RENDIMIENTO.md)
- [Bitácora de desarrollo](bitacora.md)

**Estado del proyecto:** v0.2 — Análisis y diagnóstico de rendimiento.


## MiniReto 9 — Optimización de clientes recurrentes

Se incorporaron algoritmos basados en Set y Map para reemplazar las búsquedas repetitivas del reporte de clientes recurrentes.

### Nuevas funciones

- `clientesRecurrentesSet()`
- `comprasPorCliente()`
- `clientesRecurrentesMap()`

Complejidad temporal de las nuevas implementaciones: O(n) esperada.

### Ejecutar las pruebas y mediciones

`node src/optimizarRecurrentes.js`

Se evalúan conjuntos de 1000, 10000 y 100000 ventas.

Estado: v1.0 en desarrollo.

`node src/medirMemoria.js`

La prueba utiliza 10000 ventas generadas y verifica la equivalencia de los resultados, los recorridos, la creación de arreglos y la integridad de los datos originales.

## MiniReto 10 — Complementos y frecuencias

Se incorporaron nuevos análisis comerciales mediante estructuras Map:

- Combinaciones de productos para tarjetas regalo.
- Identificación del producto estrella de cada ciudad.
- Identificación del primer cliente con una única compra registrada.

Las versiones optimizadas presentan complejidad temporal O(n) esperada.

### Ejecutar las pruebas

`node src/verificarComplementos.js`

### Nuevo módulo

`src/catalogo.js`: catálogo comercial de ocho productos con sus respectivos precios.

## MiniReto 11 — Ventana deslizante y dos punteros

Se incorporaron nuevas estrategias de optimización para el análisis comercial.

### Nuevas funciones

- `mejorSemanaBruta()`: cálculo de ventanas mediante fuerza bruta.
- `mejorSemana()`: cálculo optimizado mediante ventana deslizante.
- `parMasCercano()`: selección de dos productos según un presupuesto.

### Nuevos módulos

- `src/ventasDiarias.js`: historial de ventas diarias de septiembre.
- `src/verificarVentanas.js`: pruebas funcionales y mediciones de rendimiento.

### Ejecutar las pruebas

`node src/verificarVentanas.js`

La mejor semana de septiembre corresponde a los días 24 al 30, con ingresos de 3670000 COP.

Estado: v1.0 en desarrollo.

# Café Origen — Motor de Analítica v1.0

![Version](https://img.shields.io/badge/version-1.0-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Node.js](https://img.shields.io/badge/Node.js-LTS-green)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue)

## Descripción

Café Origen Analítica es un motor de procesamiento de ventas desarrollado con JavaScript y Node.js para transformar registros comerciales en información útil para la toma de decisiones.

El proyecto simula una solución desarrollada por Nodo Digital para una tostadora de café de especialidad de Medellín.

Su arquitectura separa los datos, los algoritmos de negocio, las pruebas, las mediciones y la presentación de resultados.

## Características

- Indicadores generales de ventas.
- Agrupaciones y rankings comerciales.
- Normalización de ciudades.
- Identificación de clientes recurrentes.
- Conteo de frecuencias mediante Map.
- Búsqueda de complementos para tarjetas regalo.
- Selección de productos mediante dos punteros.
- Análisis de períodos mediante ventana deslizante.
- Generación de datos sintéticos.
- Comparación de rendimiento entre versiones.

## Requisitos

- Node.js LTS.
- Git.
- Terminal.

No requiere instalar dependencias externas.

## Instalación

```bash
git clone https://github.com/C4SMO/cafe-origen-analitica.git
cd cafe-origen-analitica
```

## Ejecución

### Datos originales

```bash
node src/reporte.js
```

### Datos sintéticos

```bash
node src/reporte.js 10000
node src/reporte.js 100000
```

El argumento representa la cantidad de registros que se desea generar.

## Preguntas de negocio

1. ¿Cuánto dinero se vendió?
2. ¿Cuántas unidades se vendieron?
3. ¿Cuál fue la venta de mayor valor?
4. ¿Cuál es el ticket promedio?
5. ¿Qué ciudad genera mayores ingresos?
6. ¿Qué productos se venden más?
7. ¿Cuáles son los tres productos con mayores ingresos?
8. ¿Qué clientes son recurrentes?
9. ¿Cuál es el producto estrella de cada ciudad?
10. ¿Qué productos pueden combinarse para una tarjeta regalo?
11. ¿Cuál es el primer cliente que compró una sola vez?
12. ¿Cuál fue la mejor semana de ventas?
13. ¿Qué combinación aprovecha mejor un presupuesto corporativo?

## Arquitectura

| Archivo | Responsabilidad |
|---|---|
| src/datos.js | Historial original de ventas |
| src/catalogo.js | Catálogo comercial |
| src/ventasDiarias.js | Totales diarios de septiembre |
| src/analitica.js | Algoritmos de negocio |
| src/generador.js | Generación de datos sintéticos |
| src/reporte.js | Reporte comercial v1.0 |
| src/explorar.js | Exploración de datos |
| src/pruebas.js | Pruebas de indicadores |
| src/verificar.js | Equivalencia de algoritmos |
| src/depurar.js | Diagnóstico de errores |
| src/medir.js | Conteo de operaciones |
| src/medirRecurrentes.js | Diagnóstico de ciclos anidados |
| src/medirMemoria.js | Comparación espacial |
| src/generarRendimiento.js | Informe de rendimiento v0.2 |
| src/optimizarRecurrentes.js | Comparación de Set y Map |
| src/verificarComplementos.js | Pruebas de complementos y frecuencias |
| src/verificarVentanas.js | Pruebas de ventanas y dos punteros |
| src/compararVersiones.js | Comparación de rendimiento v0.1 y v1.0 |
| RENDIMIENTO.md | Informe técnico de rendimiento |
| bitacora.md | Trazabilidad del desarrollo |

## Estrategias algorítmicas

| Estrategia | Aplicación |
|---|---|
| Acumuladores | Indicadores de ingresos y unidades |
| Contadores | Frecuencia de compras |
| Set | Clientes recurrentes |
| Map | Frecuencias y complementos |
| Ventana deslizante | Mejor semana |
| Dos punteros | Presupuestos corporativos |
| Ordenamiento | Rankings comerciales |
| Recorrido único | Reducción de memoria auxiliar |

## Pruebas

```bash
node src/pruebas.js
node src/verificar.js
node src/depurar.js
node src/optimizarRecurrentes.js
node src/verificarComplementos.js
node src/verificarVentanas.js
```

El módulo depurar.js reproduce intencionalmente errores para demostrar sus correcciones.

## Rendimiento

```bash
node src/compararVersiones.js
```

El proyecto conserva los algoritmos originales para realizar comparaciones experimentales.

El reporte de producción utiliza las versiones optimizadas y evita algoritmos cuadráticos respecto al volumen de ventas.

Los resultados experimentales están disponibles en [RENDIMIENTO.md](RENDIMIENTO.md).

## Consideraciones sobre los datos

- Los registros originales se conservan sin modificaciones.
- Los nombres de ciudades se normalizan.
- Los indicadores monetarios excluyen las cantidades iguales a cero.
- Los análisis de frecuencias contabilizan apariciones de registros.
- Los clientes recurrentes se presentan mediante un conteo total y una muestra de identificadores.
- Los resultados sintéticos cambian entre ejecuciones.
- Los totales mensuales del MiniReto 11 son independientes de los doce registros originales.

## Historial de versiones

| Versión | Descripción |
|---|---|
| v0.1 | Construcción del motor de analítica |
| v0.2 | Diagnóstico de complejidad y rendimiento |
| v1.0 | Optimización, integración y lanzamiento |

## Autor

Santiago Manjarres Reyes

Proyecto académico de desarrollo de software — Riwi.

## Estado

Versión 1.0 — Entrega final del motor de analítica.


# Café Origen — Motor de Analítica v1.0

![Version](https://img.shields.io/badge/version-1.0-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![Node.js](https://img.shields.io/badge/Node.js-LTS-green)
![Dependencies](https://img.shields.io/badge/dependencies-0-blue)

## Descripción

Café Origen Analítica es un motor de procesamiento de ventas desarrollado con JavaScript y Node.js para transformar registros comerciales en información útil para la toma de decisiones.

El proyecto simula una solución desarrollada por Nodo Digital para una tostadora de café de especialidad de Medellín.

Su arquitectura separa los datos, los algoritmos de negocio, las pruebas, las mediciones y la presentación de resultados.

## Características

- Indicadores generales de ventas.
- Agrupaciones y rankings comerciales.
- Normalización de ciudades.
- Identificación de clientes recurrentes.
- Conteo de frecuencias mediante Map.
- Búsqueda de complementos para tarjetas regalo.
- Selección de productos mediante dos punteros.
- Análisis de períodos mediante ventana deslizante.
- Generación de datos sintéticos.
- Comparación de rendimiento entre versiones.

## Requisitos

- Node.js LTS.
- Git.
- Terminal.

No requiere instalar dependencias externas.

## Instalación

```bash
git clone https://github.com/C4SMO/cafe-origen-analitica.git
cd cafe-origen-analitica
```

## Ejecución

### Datos originales

```bash
node src/reporte.js
```

### Datos sintéticos

```bash
node src/reporte.js 10000
node src/reporte.js 100000
```

El argumento representa la cantidad de registros que se desea generar.

## Preguntas de negocio

1. ¿Cuánto dinero se vendió?
2. ¿Cuántas unidades se vendieron?
3. ¿Cuál fue la venta de mayor valor?
4. ¿Cuál es el ticket promedio?
5. ¿Qué ciudad genera mayores ingresos?
6. ¿Qué productos se venden más?
7. ¿Cuáles son los tres productos con mayores ingresos?
8. ¿Qué clientes son recurrentes?
9. ¿Cuál es el producto estrella de cada ciudad?
10. ¿Qué productos pueden combinarse para una tarjeta regalo?
11. ¿Cuál es el primer cliente que compró una sola vez?
12. ¿Cuál fue la mejor semana de ventas?
13. ¿Qué combinación aprovecha mejor un presupuesto corporativo?

## Arquitectura

| Archivo | Responsabilidad |
|---|---|
| src/datos.js | Historial original de ventas |
| src/catalogo.js | Catálogo comercial |
| src/ventasDiarias.js | Totales diarios de septiembre |
| src/analitica.js | Algoritmos de negocio |
| src/generador.js | Generación de datos sintéticos |
| src/reporte.js | Reporte comercial v1.0 |
| src/explorar.js | Exploración de datos |
| src/pruebas.js | Pruebas de indicadores |
| src/verificar.js | Equivalencia de algoritmos |
| src/depurar.js | Diagnóstico de errores |
| src/medir.js | Conteo de operaciones |
| src/medirRecurrentes.js | Diagnóstico de ciclos anidados |
| src/medirMemoria.js | Comparación espacial |
| src/generarRendimiento.js | Informe de rendimiento v0.2 |
| src/optimizarRecurrentes.js | Comparación de Set y Map |
| src/verificarComplementos.js | Pruebas de complementos y frecuencias |
| src/verificarVentanas.js | Pruebas de ventanas y dos punteros |
| src/compararVersiones.js | Comparación de rendimiento v0.1 y v1.0 |
| RENDIMIENTO.md | Informe técnico de rendimiento |
| bitacora.md | Trazabilidad del desarrollo |

## Estrategias algorítmicas

| Estrategia | Aplicación |
|---|---|
| Acumuladores | Indicadores de ingresos y unidades |
| Contadores | Frecuencia de compras |
| Set | Clientes recurrentes |
| Map | Frecuencias y complementos |
| Ventana deslizante | Mejor semana |
| Dos punteros | Presupuestos corporativos |
| Ordenamiento | Rankings comerciales |
| Recorrido único | Reducción de memoria auxiliar |

## Pruebas

```bash
node src/pruebas.js
node src/verificar.js
node src/depurar.js
node src/optimizarRecurrentes.js
node src/verificarComplementos.js
node src/verificarVentanas.js
```

El módulo depurar.js reproduce intencionalmente errores para demostrar sus correcciones.

## Rendimiento

```bash
node src/compararVersiones.js
```

El proyecto conserva los algoritmos originales para realizar comparaciones experimentales.

El reporte de producción utiliza las versiones optimizadas y evita algoritmos cuadráticos respecto al volumen de ventas.

Los resultados experimentales están disponibles en [RENDIMIENTO.md](RENDIMIENTO.md).

## Consideraciones sobre los datos

- Los registros originales se conservan sin modificaciones.
- Los nombres de ciudades se normalizan.
- Los indicadores monetarios excluyen las cantidades iguales a cero.
- Los análisis de frecuencias contabilizan apariciones de registros.
- Los clientes recurrentes se presentan mediante un conteo total y una muestra de identificadores.
- Los resultados sintéticos cambian entre ejecuciones.
- Los totales mensuales del MiniReto 11 son independientes de los doce registros originales.

## Historial de versiones

| Versión | Descripción |
|---|---|
| v0.1 | Construcción del motor de analítica |
| v0.2 | Diagnóstico de complejidad y rendimiento |
| v1.0 | Optimización, integración y lanzamiento |

## Autor

Santiago Manjarres Reyes

Proyecto académico de desarrollo de software — Riwi.

## Estado

Versión 1.0 — Entrega final del motor de analítica.