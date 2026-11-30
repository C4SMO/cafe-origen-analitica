# Bitácora — Café Origen Analítica

## MiniReto 1: Modelado y exploración de datos

### Diccionario de datos

| Propiedad | Tipo de dato | Descripción |
|---|---|---|
| id | Number | Identificador único del registro. |
| fecha | String | Fecha de la venta en formato AAAA-MM-DD. |
| cliente | String | Código identificador del cliente. |
| producto | String | Nombre del producto vendido. |
| ciudad | String | Ciudad donde se registra la venta. |
| cantidad | Number | Número de unidades vendidas. |
| precio | Number | Precio unitario del producto en pesos colombianos. |

### Casos borde detectados

**1. Inconsistencia en los nombres de las ciudades**

El registro 5 contiene la ciudad «medellín» en minúscula, mientras que otros registros contienen «Medellín».

Decisión: normalizar los nombres de las ciudades durante el análisis, sin modificar los datos originales.

**2. Ventas con cantidad igual a cero**

El registro 8 presenta una cantidad de cero unidades.

Decisión: conservar el registro original, pero excluirlo de los indicadores que contabilizan ventas efectivas.

**3. Clientes repetidos**

Los clientes C01, C02 y C03 aparecen en diferentes registros.

Decisión: conservar sus transacciones y evitar contabilizar varias veces al mismo cliente cuando se calculen clientes únicos. La repetición no implica necesariamente un error.

### Pseudocódigo

1. Crear un arreglo de objetos con las ventas.
2. Exportar el arreglo.
3. Importar los datos desde el módulo de exploración.
4. Consultar la cantidad de registros.
5. Consultar el primer y último registro.
6. Consultar el producto ubicado en el índice 4.
7. Mostrar la tabla completa.
8. Identificar y documentar los casos borde.

### Pruebas realizadas

- Ejecución mediante `node src/explorar.js`.
- Cantidad de registros: 12.
- Primer registro: ID 1.
- Último registro: ID 12.
- Producto en el índice 4: Origen Sierra 500 g.
- Visualización correcta de la tabla completa.
- Se corrigió un error inicial relacionado con la ruta de ejecución.

Resultado: ejecución satisfactoria.




## MiniReto 2: Indicadores mediante ciclos manuales

### Plan en pseudocódigo

#### valorVenta

- Recibir un objeto que represente una venta.
- Multiplicar la cantidad por el precio unitario.
- Retornar el resultado.

#### totalVendido

- Inicializar un acumulador total en 0.
- Recorrer el arreglo de ventas.
- Si la cantidad es mayor que 0, calcular el valor de la venta.
- Sumar el resultado al acumulador.
- Retornar el total.

#### unidadesVendidas

- Inicializar un acumulador de unidades en 0.
- Recorrer las ventas.
- Si la cantidad es mayor que 0, sumar las unidades.
- Retornar el acumulador.

#### ventaMayor

- Inicializar la venta mayor en null.
- Recorrer las ventas válidas.
- Comparar el valor de la venta actual con el mayor registrado.
- Si es superior o todavía no existe un máximo, guardar el registro actual.
- Retornar el registro completo.

#### ticketPromedio

- Inicializar un contador en 0.
- Recorrer el arreglo.
- Incrementar el contador por cada venta con cantidad mayor que 0.
- Obtener el total vendido.
- Si el contador es 0, retornar 0.
- Dividir el total vendido entre el contador.
- Retornar el resultado.

#### ventasPorCiudad

- Inicializar un acumulador en 0.
- Normalizar la ciudad solicitada.
- Recorrer las ventas.
- Normalizar la ciudad de cada registro.
- Si las ciudades coinciden y la venta es válida, acumular su valor.
- Retornar el total.

### Decisiones sobre casos borde

- Los datos originales no serán modificados.
- Las ventas con cantidad igual a cero no se consideran ventas efectivas.
- Las ciudades se normalizan mediante trim() y toLowerCase().
- Los indicadores numéricos retornan 0 cuando el arreglo está vacío.
- ventaMayor retorna null cuando no existen ventas válidas.
- En caso de empate en la venta mayor, se conserva el primer registro encontrado.
- valorVenta recibe un objeto individual, no un arreglo. Si no existe el registro, retorna 0.


### Tabla de traza 1: totalVendido

Valor inicial del acumulador: 0.

| ID | Cantidad | Precio | Valor venta | Acumulador |
|---|---:|---:|---:|---:|
| 1 | 2 | 42000 | 84000 | 84000 |
| 2 | 1 | 26000 | 26000 | 110000 |
| 3 | 1 | 95000 | 95000 | 205000 |
| 4 | 1 | 42000 | 42000 | 247000 |
| 5 | 3 | 45000 | 135000 | 382000 |
| 6 | 2 | 26000 | 52000 | 434000 |
| 7 | 1 | 120000 | 120000 | 554000 |
| 8 | 0 | 42000 | 0 | 554000 |
| 9 | 2 | 45000 | 90000 | 644000 |
| 10 | 4 | 42000 | 168000 | 812000 |
| 11 | 1 | 95000 | 95000 | 907000 |
| 12 | 3 | 26000 | 78000 | 985000 |

Resultado esperado: 985000 COP.

El registro 8 no modifica el acumulador porque su cantidad es cero.

### Tabla de traza 2: ventaMayor

Valor inicial de la variable mayor: null.

| ID | Valor actual | Máximo acumulado | ID del máximo |
|---|---:|---:|---:|
| 1 | 84000 | 84000 | 1 |
| 2 | 26000 | 84000 | 1 |
| 3 | 95000 | 95000 | 3 |
| 4 | 42000 | 95000 | 3 |
| 5 | 135000 | 135000 | 5 |
| 6 | 52000 | 135000 | 5 |
| 7 | 120000 | 135000 | 5 |
| 8 | 0 | 135000 | 5 |
| 9 | 90000 | 135000 | 5 |
| 10 | 168000 | 168000 | 10 |
| 11 | 95000 | 168000 | 10 |
| 12 | 78000 | 168000 | 10 |

Resultado esperado: registro ID 10, correspondiente al producto Origen Huila 500 g, con un valor total de 168000 COP.

### Resultados esperados de las pruebas

| Función | Arreglo completo | Un elemento | Vacío |
|---|---:|---:|---:|
| valorVenta (primer registro) | 84000 | 84000 | 0 |
| totalVendido | 985000 | 84000 | 0 |
| unidadesVendidas | 21 | 2 | 0 |
| ventaMayor | ID 10 | ID 1 | null |
| ticketPromedio | 89545.45 aprox. | 84000 | 0 |
| ventasPorCiudad | 356000 | 84000 | 0 |

### Decisiones técnicas

- Se utilizaron exclusivamente ciclos for...of para recorrer los arreglos.
- No se utilizaron los métodos map, filter ni reduce.
- Se excluyen las ventas con cantidad igual a cero de los indicadores de ventas efectivas.
- Se utiliza trim() y toLowerCase() para normalizar las ciudades.
- Se evita la división entre cero en ticketPromedio.
- Se retorna null cuando no existe una venta mayor.
- Se reutiliza valorVenta para evitar duplicar operaciones.
- Se separan las pruebas de las funciones de análisis mediante pruebas.js.
- Se conservan los datos originales.

### Comando de ejecución

`node src/pruebas.js`


## MiniReto 3: Métodos de arreglos, agrupaciones y rankings

### Objetivo

Reescribir los indicadores mediante métodos de arreglos, comprobar su equivalencia con los ciclos manuales y construir agrupaciones y rankings de productos.

### Las cinco preguntas sobre colecciones

| Función | ¿Qué recorro? | ¿Qué filtro? | ¿Qué transformo? | ¿Qué acumulo? | ¿Cómo agrupo? |
|---|---|---|---|---|---|
| totalVendidoM | Ventas | Cantidades mayores que cero | Ventas en valores monetarios | Ingresos totales | No aplica |
| unidadesVendidasM | Ventas | Cantidades mayores que cero | Objetos en cantidades | Unidades vendidas | No aplica |
| ventasPorCiudadM | Ventas | Ciudad solicitada y ventas válidas | Ventas en valores monetarios | Ingresos de una ciudad | No aplica |
| totalPorCiudad | Ventas | Ventas válidas | Nombres de ciudades normalizados | Ingresos | Por ciudad |
| unidadesPorProducto | Ventas | Ventas válidas | Nombre como clave del diccionario | Cantidades | Por producto |
| topProductosPorValor | Ventas | Ventas válidas | Diccionario en arreglo de objetos | Ingresos por producto | Por producto |

### Métodos utilizados

- `filter()`: selecciona las ventas que cumplen una condición.
- `map()`: transforma los elementos de un arreglo.
- `reduce()`: acumula valores y construye agrupaciones.
- `sort()`: ordena productos mediante un criterio numérico descendente.
- `slice()`: selecciona los primeros k elementos.
- `Object.entries()`: convierte las propiedades de un objeto en pares clave-valor.
- Operador de propagación (`...`): crea una copia superficial del arreglo antes de ordenar.

### Decisiones técnicas

- Se conservan las funciones desarrolladas con ciclos manuales.
- Se utiliza un valor inicial explícito en cada reduce.
- Se excluyen registros con cantidad igual a cero.
- Se normalizan las ciudades mediante trim y toLowerCase.
- Los ingresos se calculan reutilizando valorVenta.
- Las agrupaciones utilizan objetos como diccionarios.
- El arreglo original no se modifica durante el ordenamiento.
- Los indicadores numéricos retornan cero ante arreglos vacíos.
- Las agrupaciones vacías retornan un objeto vacío y los rankings vacíos retornan un arreglo vacío.

### Resultados esperados de equivalencia

| Indicador | Ciclos | Métodos |
|---|---:|---:|
| Total vendido | 985000 | 985000 |
| Unidades vendidas | 21 | 21 |
| Ventas Medellín | 356000 | 356000 |

### Agrupación por ciudad

| Ciudad | Ingresos COP |
|---|---:|
| Medellín | 356000 |
| Bogotá | 276000 |
| Cali | 185000 |
| Pereira | 168000 |
| Total | 985000 |

### Ranking por unidades

| Producto | Unidades |
|---|---:|
| Origen Huila 500 g | 7 |
| Origen Nariño 250 g | 6 |
| Origen Sierra 500 g | 5 |
| Prensa francesa | 2 |
| Molino manual | 1 |

### Top 3 productos por ingresos

| Posición | Producto | Ingresos COP |
|---|---|---:|
| 1 | Origen Huila 500 g | 294000 |
| 2 | Origen Sierra 500 g | 225000 |
| 3 | Prensa francesa | 190000 |

### Plan de verificación

Se creó el archivo verificar.js para comparar los resultados de ambos algoritmos, comprobar el comportamiento ante arreglos vacíos, validar la normalización de ciudades y verificar que los datos originales permanezcan intactos.

Comando de ejecución: `node src/verificar.js`.



## MiniReto 4: Integración, depuración y entrega v0.1

### Objetivo

Integrar las funciones de análisis en un reporte de negocio por consola y comprobar la corrección de los errores relacionados con la agrupación de ciudades y el cálculo del ticket promedio.

### Pseudocódigo

1. Importar los datos y las funciones de análisis.
2. Crear una función para formatear valores monetarios.
3. Calcular y mostrar los indicadores generales.
4. Agrupar los ingresos por ciudad.
5. Agrupar y ordenar las unidades por producto.
6. Mostrar los tres productos con mayores ingresos.
7. Filtrar las ventas de una fecha determinada.
8. Comprobar el comportamiento de una fecha sin ventas.
9. Verificar los errores reportados.

### Depuración 1: Ciudades duplicadas

**Síntoma:** Bogotá aparece en dos grupos diferentes.

**Entrada que produce el error:** dos registros con las ciudades "Bogotá" y "Bogotá ", respectivamente.

**Hipótesis:** JavaScript interpreta las cadenas con espacios adicionales como valores diferentes.

**Prueba realizada:** se diseñó una agrupación sin normalización y se comparó con la función totalPorCiudad.

**Causa:** ausencia de normalización antes de utilizar los nombres como claves de un objeto.

**Corrección:** aplicar trim() y toLowerCase() antes de agrupar y generar un nombre uniforme para la presentación.

**Resultado esperado:** un único grupo Bogotá con ingresos de 78000 COP en los datos de prueba.

### Depuración 2: Ticket promedio igual a NaN

**Síntoma:** el ticket promedio muestra NaN cuando no existen ventas.

**Entrada que produce el error:** un arreglo vacío obtenido al consultar la fecha 2026-09-07.

**Hipótesis:** la función realiza una división entre cero.

**Prueba realizada:** se diseñó una comparación entre la operación directa 0/0 y la función ticketPromedio.

**Causa:** ausencia de una validación del contador antes de efectuar la división.

**Corrección:** comprobar si el número de ventas válidas es cero y retornar 0 antes de realizar la operación.

**Resultado esperado:** ticket promedio igual a cero, sin errores en el reporte final.

### Decisiones técnicas

- Se mantienen separados los datos, la lógica de negocio, las pruebas y el reporte.
- Se reutilizan las funciones desarrolladas en los MiniRetos anteriores.
- La función ventasDelDia retorna un arreglo de registros correspondientes a la fecha solicitada.
- Se utiliza toLocaleString("es-CO") para representar los valores monetarios.
- No se modifica el arreglo original.
- Cuando no existe una venta mayor, se muestra el mensaje "Sin ventas".
- Los errores se reproducen de forma controlada en depurar.js, sin incorporarlos al reporte final.

### Resultados esperados del reporte general

| Indicador | Resultado |
|---|---:|
| Registros | 12 |
| Ventas válidas | 11 |
| Total vendido | 985000 COP |
| Unidades vendidas | 21 |
| Venta mayor | 168000 COP |
| Ticket promedio | 89545.45 COP aprox. |
| Ciudades | 4 |

### Pruebas del reporte diario

| Indicador | 2026-09-01 | 2026-09-07 |
|---|---:|---:|
| Registros | 2 | 0 |
| Total vendido | 110000 | 0 |
| Unidades | 3 | 0 |
| Ticket promedio | 55000 | 0 |

### Comandos de verificación

- `node src/explorar.js`
- `node src/pruebas.js`
- `node src/verificar.js`
- `node src/depurar.js`
- `node src/reporte.js`

### Entrega

Versión v0.1 del motor de analítica de Café Origen, desarrollada mediante JavaScript, Node.js y CommonJS, con control de versiones mediante Git y GitHub.


## MiniReto 5: Generación de datos y conteo de operaciones

### Predicciones antes de medir

Se espera que, al multiplicar por diez el número de registros, las funciones que recorren completamente el arreglo aumenten aproximadamente diez veces su número de operaciones.

| Función | Complejidad estimada | Crecimiento esperado |
|---|---|---|
| totalVendido | O(n) | 10 veces |
| ventaMayor | O(n) | Aproximadamente 10 veces |
| totalPorCiudad | O(n) | 10 veces |
| primeraVenta | O(1) | Permanece constante |

### Criterio de medición

Se utilizará un objeto contador para registrar las visitas a elementos y las comparaciones explícitas realizadas por cada algoritmo instrumentado.

Para primeraVenta se contabilizará un acceso directo al arreglo.

No se pretende contabilizar todas las instrucciones internas del motor de JavaScript, sino operaciones representativas del crecimiento de cada algoritmo.



### Resultados de la medición

| Tamaño | totalVendido | ventaMayor | totalPorCiudad | primeraVenta |
|---:|---:|---:|---:|---:|
| 100 | 200 | 399 | 200 | 1 |
| 1000 | 2000 | 3999 | 2000 | 1 |
| 10000 | 20000 | 39999 | 20000 | 1 |
| 100000 | 200000 | 399999 | 200000 | 1 |

### Clasificación de los algoritmos

**totalVendido — O(n)**

Recorre todos los registros una sola vez. Por cada elemento contabiliza una visita y una comparación. El número de operaciones crece proporcionalmente al tamaño del arreglo.

**ventaMayor — O(n)**

Recorre todos los registros para identificar la venta de mayor valor. Aunque realiza más comparaciones, no contiene ciclos anidados. Su crecimiento continúa siendo lineal.

**totalPorCiudad — O(n)**

Recorre las ventas una sola vez y acumula los ingresos utilizando un objeto como diccionario. Las operaciones de acceso al diccionario se consideran de costo constante esperado y los nombres de las ciudades tienen longitud acotada.

**primeraVenta — O(1)**

Accede directamente al índice cero del arreglo sin realizar recorridos. Su número de operaciones no depende del tamaño de la entrada.

### Comparación entre predicciones y resultados

Los resultados esperados respaldan las predicciones iniciales. Las funciones lineales aumentan aproximadamente diez veces su número de operaciones cuando el tamaño del arreglo se multiplica por diez. La función constante conserva una operación independientemente del volumen de datos.

Ninguna de las cuatro funciones presenta complejidad cuadrática.

### Decisiones técnicas

- Se conservaron las funciones originales del motor v0.1.
- Se crearon versiones instrumentadas independientes.
- Se utilizaron objetos para almacenar los contadores.
- Cada medición comienza con un contador inicializado en cero.
- Se mantuvo la estructura original de los registros.
- Se conservaron los precios asociados a cada producto.
- Los datos generados tienen cantidades entre 1 y 5.
- El conteo de operaciones es independiente del tiempo de ejecución.

### Comando de ejecución

`node src/medir.js`


## MiniReto 6: Diagnóstico de complejidad cuadrática

### Objetivo

Analizar el rendimiento de la función clientesRecurrentes mediante ciclos anidados, mediciones de tiempo y estimaciones de escalabilidad.

### Predicción

Se espera que al duplicar el tamaño de la entrada, las comparaciones entre clientes y el tiempo de ejecución aumenten aproximadamente cuatro veces para los datos generados.

### Verificación funcional

Con los doce registros originales, la función debe retornar los clientes C01, C02 y C03.

### Traza manual

Arreglo de cinco ventas con los clientes C01, C02, C03, C01 y C04.

| Índice i | Índices j comparados | Comparaciones | Coincidencias |
|---:|---|---:|---|
| 0 | 1, 2, 3, 4 | 4 | C01 |
| 1 | 2, 3, 4 | 3 | Ninguna |
| 2 | 3, 4 | 2 | Ninguna |
| 3 | 4 | 1 | Ninguna |
| 4 | Ninguno | 0 | Ninguna |
| Total | | 10 | C01 |

La cantidad de comparaciones entre clientes se obtiene mediante:

C(n) = n(n - 1) / 2

El término dominante es n², por lo que los ciclos anidados tienen complejidad cuadrática.

### Mediciones de referencia

Las siguientes mediciones corresponden a una ejecución de referencia en Node.js v22.16.0. Se realizaron tres pruebas por tamaño y se seleccionó la mediana.

| Registros | Comparaciones | Tiempo (ms) | Factor |
|---:|---:|---:|---:|
| 1000 | 499500 | 3.565 | — |
| 2000 | 1999000 | 14.430 | 4.05 |
| 4000 | 7998000 | 58.779 | 4.07 |
| 8000 | 31996000 | 223.751 | 3.81 |
| 16000 | 127992000 | 1000.766 | 4.47 |

Los resultados muestran que el tiempo aumenta aproximadamente cuatro veces cuando se duplica el tamaño de la entrada.

### Estimaciones de rendimiento

Se utiliza la fórmula:

T(n) = T₀ × (n / n₀)²

Tomando como referencia 16000 registros y 1000.766 milisegundos:

| Registros | Comparaciones | Tiempo estimado |
|---:|---:|---:|
| 100000 | 4999950000 | 39.09 segundos |
| 1000000 | 499999500000 | 65.15 minutos |

Estas estimaciones suponen que se mantiene el comportamiento cuadrático observado. No constituyen mediciones reales de estos tamaños.

### Costo oculto de includes()

El método includes realiza una búsqueda secuencial dentro del arreglo de clientes recurrentes.

Aunque los ciclos anidados realizan O(n²) comparaciones entre clientes, includes puede necesitar O(n) operaciones adicionales en cada llamada.

En determinadas distribuciones de clientes, el peor caso del algoritmo completo puede alcanzar O(n³).

La complejidad espacial auxiliar es O(n), porque el arreglo de clientes recurrentes puede crecer proporcionalmente al número de registros.

### Conclusión para la gerente

El reporte actual funciona correctamente con pocos registros, pero pierde eficiencia cuando aumenta el historial de ventas.

Esto ocurre porque el sistema compara repetidamente las compras entre sí para identificar clientes recurrentes. Cuando se duplica la cantidad de información, el trabajo puede multiplicarse aproximadamente por cuatro o incluso más.

Con el crecimiento comercial previsto, este procedimiento podría generar tiempos de espera inaceptables. Se recomienda optimizar el algoritmo antes de utilizarlo con grandes volúmenes de información.

### Decisiones técnicas

- Se conservó el algoritmo original para diagnosticar su comportamiento.
- Se utilizó el generador del MiniReto 5.
- Se excluyó la generación de datos del tiempo medido.
- Se utilizaron console.time, console.timeEnd y performance.now.
- Se seleccionó la mediana de tres mediciones.
- La prueba de 100000 registros está condicionada a una estimación inferior a dos minutos.

### Comando de ejecución

`node src/medirRecurrentes.js`

Prueba adicional:

`node src/medirRecurrentes.js --100k`




## MiniReto 7: Complejidad espacial y recorrido único

### Objetivo

Comparar el consumo de memoria y el número de recorridos de una cadena de métodos frente a un algoritmo de una sola pasada.

### Predicción

Ambas funciones tendrán complejidad temporal O(n). Sin embargo, la versión encadenada necesitará memoria adicional proporcional a la entrada, mientras que la versión con un ciclo utilizará memoria constante.

### Comparación de algoritmos

| Característica | Cadena | Una pasada |
|---|---|---|
| Etapas de recorrido | 4 | 1 |
| Arreglos nuevos | 3 | 0 |
| Complejidad temporal | O(n) | O(n) |
| Complejidad espacial | O(n) | O(1) |
| Modifica los datos originales | No | No |

### Análisis temporal

La versión encadenada realiza cuatro etapas:

1. map: normalización de las ciudades.
2. filter: selección de las ventas válidas de la ciudad.
3. map: transformación de las ventas en valores monetarios.
4. reduce: acumulación de los ingresos.

Los dos primeros métodos recorren n elementos. Los dos siguientes recorren m elementos, donde m representa las ventas que cumplen la condición.

El número de visitas es:

T(n, m) = 2n + 2m

En el peor caso, cuando todas las ventas coinciden:

T(n) = 4n

Al eliminar las constantes, obtenemos O(n).

La versión de una pasada realiza n visitas, por lo que también pertenece a O(n).

### Análisis espacial

La versión encadenada crea tres arreglos adicionales y nuevos objetos durante la normalización. Su consumo de memoria crece proporcionalmente al tamaño de los datos.

La versión de una pasada utiliza un acumulador y variables temporales, sin crear colecciones intermedias. Su complejidad espacial es O(1), considerando nombres de ciudades de longitud acotada.

### Clasificación espacial del motor

| Función | Complejidad espacial |
|---|---|
| valorVenta | O(1) |
| totalVendido | O(1) |
| unidadesVendidas | O(1) |
| ventaMayor | O(1) |
| ticketPromedio | O(1) |
| ventasPorCiudad | O(1) |
| totalVendidoM | O(n) |
| unidadesVendidasM | O(n) |
| ventasPorCiudadM | O(n) |
| totalPorCiudad | O(n) |
| unidadesPorProducto | O(n) |
| topProductosPorValor | O(n) |
| ventasDelDia | O(n) |
| totalVendidoI | O(1) |
| ventaMayorI | O(1) |
| totalPorCiudadI | O(c) |
| primeraVenta | O(1) |
| clientesRecurrentes | O(n) |
| totalCiudadCadena | O(n) |
| totalCiudadUnaPasada | O(1) |

Los diccionarios de agrupación dependen de la cantidad de claves distintas. Para ciudades se utiliza O(c) y para productos O(p). No obstante, los arreglos intermedios creados por filter y otros métodos hacen que varias funciones tengan una complejidad espacial de O(n).

### Resultados de referencia

Se realizó una prueba independiente con 10000 registros generados.

| Indicador | Cadena | Una pasada |
|---|---:|---:|
| Ingresos | 485997000 | 485997000 |
| Visitas | 24990 | 10000 |
| Arreglos nuevos | 3 | 0 |
| Resultado con arreglo vacío | 0 | 0 |

La versión de una pasada redujo aproximadamente un 59.98 % las visitas a elementos en esta prueba.

Los resultados de la ejecución local deben registrarse después de ejecutar medirMemoria.js.

### Decisión técnica

Se selecciona totalCiudadUnaPasada como implementación preferida para el motor de producción.

Aunque los métodos encadenados ofrecen una representación declarativa y legible, la versión de una pasada obtiene el mismo resultado utilizando menos memoria auxiliar y realizando menos recorridos.

Esta decisión responde a las restricciones de memoria del servidor donde se ejecutará el motor.

Se conservará totalCiudadCadena como referencia para futuras comparaciones de rendimiento.

### Conclusión

Dos algoritmos pueden pertenecer a la misma categoría de complejidad temporal y presentar diferencias importantes en su cantidad real de operaciones y consumo de memoria.

### Comando de ejecución 

## MiniReto 8: Informe de rendimiento y entrega v0.2

### Objetivo

Documentar la complejidad temporal y espacial del motor de analítica, establecer proyecciones de escalabilidad e identificar las funciones que requieren optimización.

### Metodología

Se desarrolló el archivo generarRendimiento.js para automatizar las mediciones y la construcción del informe técnico RENDIMIENTO.md.

Se utilizaron 10000 ventas sintéticas, compartidas entre los algoritmos evaluados. Se realizaron tres muestras de tiempo y se seleccionó la mediana para reducir la influencia de fluctuaciones del sistema.

### Resultados

Las mediciones obtenidas se encuentran documentadas en RENDIMIENTO.md, junto con la clasificación de cada función y sus respectivas justificaciones.

### Proyección

Se estimó el rendimiento con 1000000 de ventas utilizando los tiempos medidos y la complejidad temporal de cada algoritmo.

Las proyecciones representan estimaciones matemáticas y no garantías de rendimiento en producción.

### Identificación del principal riesgo

La función clientesRecurrentes representa el principal cuello de botella del motor debido a sus ciclos anidados y las búsquedas adicionales mediante includes.

### Plan de optimización

Se propone utilizar un diccionario o Map para almacenar la frecuencia de aparición de cada cliente, evitando comparar repetidamente las ventas entre sí.

La mejora permitiría alcanzar una complejidad temporal esperada O(n), utilizando memoria adicional proporcional a los clientes distintos.

Esta optimización no se implementa todavía.

### Decisiones técnicas

- Conservar los algoritmos originales como referencia.
- Utilizar mediciones reales del entorno de ejecución.
- Separar los resultados experimentales del análisis teórico.
- Preferir recorridos únicos cuando existan restricciones de memoria.
- Documentar las limitaciones de las proyecciones.

### Revisión por un compañero

- Compañero revisor: pendiente.
- Observación recibida: pendiente.
- Respuesta a la observación: pendiente.
- Corrección realizada: pendiente.

### Conclusión de la sesión

La complejidad algorítmica permite identificar problemas de escalabilidad antes de que estos afecten el funcionamiento del software en producción.

El motor v0.2 cuenta con mecanismos de generación de datos, instrumentación, medición y documentación de rendimiento.


## MiniReto 9: Optimización de clientes recurrentes con Set y Map

### 1. Entender el problema

Entrada: arreglo de objetos que representan ventas.

Salida: arreglo de identificadores de clientes que aparecen más de una vez.

Restricciones:

- No devolver clientes duplicados.
- No modificar el arreglo original.
- Mantener la equivalencia con el algoritmo anterior.
- Procesar 100000 ventas en menos de un segundo.
- El orden de los resultados puede variar.

### 2. Ejemplos y casos borde

| Entrada: clientes | Resultado esperado |
|---|---|
| [] | [] |
| [C01] | [] |
| [C01, C02] | [] |
| [C01, C01] | [C01] |
| [C01, C02, C01, C02] | [C01, C02] |
| [C01, C01, C01] | [C01] |

Con los datos originales se esperan los clientes C01, C02 y C03.

### 3. Fuerza bruta

El algoritmo original compara cada venta con todas las posteriores mediante ciclos anidados.

Cantidad de comparaciones entre clientes:

C(n) = n(n - 1) / 2

Los ciclos tienen complejidad cuadrática O(n²). Sin embargo, las búsquedas adicionales mediante includes pueden elevar la complejidad del algoritmo completo a O(n³) en el peor caso.

### 4. Optimizar

Se identifica que el algoritmo repite búsquedas de clientes que podrían almacenarse previamente.

Se plantean dos estrategias:

- Set: almacenar clientes vistos y clientes recurrentes.
- Map: almacenar el número de apariciones de cada cliente.

Ambas estrategias evitan los ciclos anidados y las búsquedas secuenciales mediante includes.

### 5. Implementar

Se desarrollaron tres funciones:

- clientesRecurrentesSet: identifica clientes recurrentes mediante dos conjuntos.
- comprasPorCliente: construye un mapa de frecuencias.
- clientesRecurrentesMap: obtiene los clientes recurrentes desde el mapa de frecuencias.

La implementación conserva el criterio original de contabilizar registros por cliente.

### 6. Probar

Se diseñaron pruebas de equivalencia utilizando los datos originales, 5000 ventas generadas, arreglos vacíos, una sola venta y clientes repetidos.

Los resultados se ordenan antes de compararlos, debido a que los algoritmos pueden devolver los clientes en diferente orden.

Se utiliza assert.deepEqual para detectar resultados diferentes.

### Predicción de rendimiento

Al multiplicar por diez la cantidad de ventas:

- El algoritmo original aumentará aproximadamente cien veces las comparaciones entre pares.
- Los algoritmos optimizados aumentarán aproximadamente diez veces su trabajo.

### Mediciones

Ejecutar node src/optimizarRecurrentes.js y registrar la tabla Markdown generada por el programa.

La versión original no se ejecutará con 100000 registros debido a su elevado costo computacional.

### Complejidad algorítmica

| Función | Tiempo | Espacio adicional |
|---|---|---|
| clientesRecurrentes | O(n³), peor caso | O(n) |
| clientesRecurrentesSet | O(n) esperado | O(u) |
| comprasPorCliente | O(n) esperado | O(u) |
| clientesRecurrentesMap | O(n) esperado | O(u) |

Donde u representa el número de clientes distintos. En el peor caso, u puede crecer proporcionalmente a n, por lo que el espacio adicional es O(n).

### Intercambio entre tiempo y memoria

Las nuevas implementaciones utilizan estructuras adicionales para almacenar información sobre los clientes.

Aunque necesitan memoria para los conjuntos y mapas, reducen considerablemente las búsquedas repetidas.

Se obtiene una solución con crecimiento temporal lineal esperado, adecuada para volúmenes superiores de información.

### Decisión técnica

Se selecciona clientesRecurrentesSet como implementación preferida cuando únicamente se necesitan los clientes recurrentes.

La versión Map se conserva porque permite consultar también la frecuencia de compras de cada cliente y reutilizar esa información en otros análisis comerciales.

El algoritmo original se conserva como referencia de rendimiento.

### Conclusión

Al almacenar los resultados de búsquedas anteriores, se elimina la necesidad de comparar repetidamente las ventas entre sí.

La optimización reduce el costo computacional del reporte y mejora su escalabilidad.

`node src/medirMemoria.js`

## MiniReto 10: Complementos y conteo de frecuencias

### Objetivo

Resolver problemas comerciales mediante estructuras clave-valor, evitando comparaciones repetitivas y utilizando algoritmos de complejidad temporal lineal esperada.

### 1. Entender

Se identificaron tres problemas:

- Encontrar dos productos distintos cuyos precios sumen un valor determinado.
- Identificar el producto que aparece con mayor frecuencia en cada ciudad.
- Encontrar el primer cliente que aparece una sola vez en el historial.

### 2. Ejemplos y casos borde

| Entrada | Resultado esperado |
|---|---|
| Tarjeta de 87000 | Huila 500 g y Sierra 500 g |
| Tarjeta de 61000 | Nariño 250 g y taza de cerámica |
| Tarjeta de 10000 | null |
| Catálogo vacío | null |
| Catálogo con un solo producto | null |
| Ventas vacías | Agrupación vacía |
| Historial sin clientes únicos | null |
| Empate de productos | Primer producto registrado |

### 3. Fuerza bruta

La función comboRegalo compara pares de productos mediante ciclos anidados.

En el peor caso realiza n(n-1)/2 comparaciones, por lo que su complejidad temporal es O(n²).

No necesita estructuras adicionales de tamaño proporcional a la entrada.

### 4. Optimización mediante complementos

Para cada producto se calcula:

Complemento = valor objetivo - precio actual.

Se utiliza un Map para consultar si el complemento apareció anteriormente.

El producto actual se almacena después de realizar la búsqueda, evitando combinarlo consigo mismo.

### Traza manual: tarjeta de 87000

| Iteración | Producto | Precio | Complemento | ¿Existe? | Acción |
|---|---|---:|---:|---|---|
| 1 | Nariño 250 g | 26000 | 61000 | No | Guardar 26000 |
| 2 | Huila 500 g | 42000 | 45000 | No | Guardar 42000 |
| 3 | Sierra 500 g | 45000 | 42000 | Sí | Retornar combinación |

Resultado: 42000 + 45000 = 87000 COP.

### 5. Implementación

Se implementaron cuatro funciones:

- comboRegalo: búsqueda mediante fuerza bruta.
- comboRegaloMap: búsqueda mediante complementos.
- productoEstrellaPorCiudad: agrupación mediante mapas de frecuencias.
- primerClienteUnico: conteo de frecuencias y búsqueda en orden de aparición.

Se reutilizó comprasPorCliente, desarrollada durante el MiniReto 9.

### 6. Pruebas

Se creó verificarComplementos.js para comprobar:

- Existencia de combinaciones para 87000 y 61000.
- Ausencia de combinación para 10000.
- Imposibilidad de combinar un producto consigo mismo.
- Combinación de productos distintos con igual precio.
- Agrupación correcta de productos por ciudad.
- Identificación del primer cliente único.
- Comportamiento ante arreglos vacíos.
- Rendimiento con 100000 ventas.

Comando: `node src/verificarComplementos.js`.

Resultados de ejecución local: pendientes de registrar.

### Clasificación de complejidad

| Función | Tiempo | Espacio |
|---|---|---|
| comboRegalo | O(n²) | O(1) |
| comboRegaloMap | O(n) esperado | O(n) |
| productoEstrellaPorCiudad | O(n) esperado | O(g), peor caso O(n) |
| primerClienteUnico | O(n) esperado | O(u), peor caso O(n) |

Donde g representa las combinaciones distintas de ciudad y producto, y u representa los clientes distintos.

### Decisiones técnicas

- Se conserva la versión de fuerza bruta como referencia.
- Se prefiere comboRegaloMap para la versión de producción.
- Se considera que el catálogo contiene productos únicos.
- Se normalizan los nombres de las ciudades.
- Los empates se resuelven conservando la primera aparición.
- Se contabilizan apariciones de productos, no unidades vendidas.
- Se contabilizan registros por cliente para conservar el criterio de los retos anteriores.
- Se retorna null cuando no existe una solución.
- No se modifican los arreglos originales.

### Conclusión

El almacenamiento de información mediante Map permite sustituir búsquedas repetitivas por consultas eficientes.

Los patrones de complementos y conteo de frecuencias permiten resolver los nuevos problemas comerciales con complejidad temporal lineal esperada, a cambio de utilizar memoria adicional.


## MiniReto 11: Ventana deslizante y dos punteros

### Objetivo

Aplicar estrategias de resolución de problemas para reducir operaciones repetitivas en el análisis de ventas consecutivas y la selección de productos según un presupuesto.

### 1. Entender

Problema 1:

- Entrada: arreglo de ventas diarias y tamaño de ventana k.
- Salida: total máximo de ventas consecutivas y día de inicio.
- Restricción: la ventana debe contener exactamente k días.

Problema 2:

- Entrada: catálogo de productos y presupuesto.
- Salida: dos productos cuya suma sea la mayor posible sin superar el presupuesto.
- Restricción: seleccionar dos productos distintos.

### 2. Ejemplos y casos borde

| Entrada | Resultado esperado |
|---|---|
| Septiembre, k = 7 | Total 3670, inicio día 24 |
| Arreglo vacío | null |
| k mayor que la entrada | null |
| k igual a cero | null |
| Empate entre ventanas | Primera ventana |
| Presupuesto 100000 | Total 97000 |
| Presupuesto 140000 | Total 140000 |
| Presupuesto 40000 | null |
| Catálogo con menos de dos productos | null |

### 3. Fuerza bruta

La función mejorSemanaBruta calcula independientemente la suma de cada ventana.

Cantidad de sumas:

(n - k + 1) × k

Su complejidad temporal es O(n × k) y su espacio adicional es O(1).

Cuando k es constante, el crecimiento es lineal respecto a n. Cuando k crece proporcionalmente a n, el peor caso puede ser cuadrático.

### 4. Optimización mediante ventana deslizante

Se calcula la suma de la primera ventana y posteriormente se resta el elemento que sale y se suma el elemento que entra.

Esto evita recalcular los elementos compartidos entre ventanas consecutivas.

Cantidad de operaciones aritméticas:

k + 2(n - k)

Al simplificar la expresión se obtiene una complejidad temporal O(n).

La memoria adicional permanece constante: O(1).

### Traza de las tres primeras ventanas

```text
Día:       01  02  03  04  05  06  07  08  09
Ventas:   320 410 280 390 510 620 700 300 290

Ventana 1 [320 410 280 390 510 620 700]
Ventana 2     [410 280 390 510 620 700 300]
Ventana 3         [280 390 510 620 700 300 290]
```

| Ventana | Días | Sale | Entra | Total |
|---|---|---:|---:|---:|
| 1 | 1-7 | — | — | 3230 |
| 2 | 2-8 | 320 | 300 | 3210 |
| 3 | 3-9 | 410 | 290 | 3090 |

Todos los valores están expresados en miles de pesos.

### Resultado de septiembre

La mejor semana comienza el día 24 y termina el día 30.

440 + 500 + 590 + 650 + 720 + 400 + 370 = 3670.

Total: 3670000 COP.

### 5. Estrategia de dos punteros

Se crea una copia del catálogo y se ordena numéricamente por precio.

Se inicializa un puntero izquierdo en el primer producto y uno derecho en el último.

- Si la suma supera el presupuesto, se mueve el puntero derecho hacia la izquierda para reducir el precio.
- Si la suma es válida, se almacena cuando mejora el resultado anterior y se mueve el puntero izquierdo hacia la derecha.
- Si la suma coincide exactamente con el presupuesto, se retorna inmediatamente el resultado.
- Si los punteros se encuentran sin haber identificado una combinación válida, se retorna null.

### Traza de punteros: presupuesto 100000 COP

Catálogo ordenado:

18000, 26000, 35000, 42000, 45000, 79000, 95000, 120000.

| Paso | Izquierdo | Derecho | Suma | Acción | Mejor suma |
|---:|---:|---:|---:|---|---:|
| 1 | 18000 | 120000 | 138000 | Reducir derecho | — |
| 2 | 18000 | 95000 | 113000 | Reducir derecho | — |
| 3 | 18000 | 79000 | 97000 | Guardar y avanzar izquierdo | 97000 |
| 4 | 26000 | 79000 | 105000 | Reducir derecho | 97000 |
| 5 | 26000 | 45000 | 71000 | Avanzar izquierdo | 97000 |
| 6 | 35000 | 45000 | 80000 | Avanzar izquierdo | 97000 |
| 7 | 42000 | 45000 | 87000 | Avanzar izquierdo | 97000 |

Resultado: filtros de papel x100 y Origen Huila 1 kg.

Total: 97000 COP.

Saldo: 3000 COP.

### 6. Implementación y pruebas

Se implementaron las funciones:

- mejorSemanaBruta
- mejorSemana
- parMasCercano

Se creó verificarVentanas.js para verificar la equivalencia entre algoritmos, medir sus tiempos y comprobar los casos borde.

Se utilizan tres mediciones y se selecciona la mediana.

Las pruebas incluyen ventanas de 7 y 1000 días sobre un conjunto de 100000 valores aleatorios.

Resultados de las mediciones locales: pendientes de registrar mediante la tabla generada por la terminal.

### Complejidad algorítmica

| Función | Tiempo | Espacio |
|---|---|---|
| mejorSemanaBruta | O(n × k) | O(1) |
| mejorSemana | O(n) | O(1) |
| parMasCercano | O(n log n) | O(n) |

En parMasCercano, el ordenamiento tiene costo O(n log n), bajo el modelo habitual de ordenamiento por comparación, mientras que el recorrido mediante dos punteros es O(n).

Al combinar ambas operaciones domina el ordenamiento.

Si el catálogo estuviera previamente ordenado, la búsqueda mediante dos punteros podría realizarse en O(n).

### Decisiones técnicas

- Se conserva el algoritmo de fuerza bruta como referencia.
- Se selecciona la ventana deslizante para producción.
- Se mantiene el primer resultado encontrado en caso de empate.
- Se retorna null cuando la entrada no permite obtener una solución.
- Los días se presentan comenzando desde 1.
- Se conserva el catálogo original mediante una copia.
- Se supone que el catálogo contiene productos únicos.
- Los valores diarios se mantienen en miles de pesos y se convierten a pesos al presentar el resultado.

### Conclusión

La ventana deslizante permite reutilizar resultados anteriores y evitar sumas repetitivas.

La técnica de dos punteros aprovecha el orden de los datos para descartar combinaciones sin evaluar todos los pares posibles.

Ambas estrategias permiten construir algoritmos más eficientes y escalables.

## MiniReto 12: Integración y lanzamiento v1.0

### Objetivo

Integrar los algoritmos optimizados, comprobar el rendimiento del producto final y consolidar su documentación técnica.

### Implementación

Se actualizó reporte.js para integrar los indicadores originales y los nuevos análisis comerciales.

Se incorporó process.argv para seleccionar el volumen de datos desde la terminal.

Se creó compararVersiones.js para recuperar el reporte histórico v0.1 desde Git y compararlo con la versión actual utilizando los mismos conjuntos de datos.

### Resumen de los doce MiniRetos

| Reto | Trabajo desarrollado | Estrategia aplicada |
|---|---|---|
| 1 | Modelado y exploración de ventas | Arreglos, objetos y análisis de datos |
| 2 | Indicadores básicos | Contador, acumulador y máximo |
| 3 | Agrupaciones y rankings | Map, filter, reduce y sort |
| 4 | Reporte inicial v0.1 | Modularización y depuración |
| 5 | Generador y conteo de operaciones | Instrumentación y análisis Big O |
| 6 | Diagnóstico de clientes recurrentes | Fuerza bruta y ciclos anidados |
| 7 | Análisis espacial | Recorrido único y reducción de arreglos |
| 8 | Informe v0.2 | Medición, proyección y análisis de riesgos |
| 9 | Optimización de clientes recurrentes | Set, Map y almacenamiento de frecuencias |
| 10 | Nuevos análisis comerciales | Complementos y conteo de frecuencias |
| 11 | Mejor semana y presupuestos | Ventana deslizante y dos punteros |
| 12 | Entrega final v1.0 | Integración, pruebas y documentación |

### Estrategias de optimización

#### Clientes recurrentes

Se sustituyeron las comparaciones repetitivas entre ventas por estructuras Set y Map.

La nueva solución presenta crecimiento temporal lineal esperado.

#### Consulta por ciudad

Se reemplazaron los recorridos encadenados por una sola pasada cuando se consulta una ciudad específica, reduciendo la memoria auxiliar a O(1).

#### Tarjetas regalo

Se aplicó el patrón de complementos para evitar comparar todos los pares de productos.

#### Conteo de frecuencias

Se utilizaron mapas para almacenar las apariciones de clientes y productos, evitando búsquedas repetitivas.

#### Mejor semana

Se implementó una ventana deslizante que reutiliza las sumas anteriores.

#### Presupuestos corporativos

Se aplicó ordenamiento numérico y dos punteros para descartar combinaciones sin revisar todos los pares posibles.

### Evidencia experimental

| Función | Entrada | Resultado |
|---|---:|---:|
| Producto estrella | 100000 ventas | 22.632 ms |
| Primer cliente único | 100000 ventas | 26.467 ms |
| Ventana deslizante, k=7 | 100000 días | 0.2660 ms |
| Ventana deslizante, k=1000 | 100000 días | 0.2161 ms |

La ventana deslizante obtuvo mejoras experimentales de 4.43 y 263.90 veces respecto a la fuerza bruta en las pruebas realizadas.

Las mediciones completas de las versiones v0.1 y v1.0 se incorporan automáticamente en RENDIMIENTO.md mediante compararVersiones.js.

### Evolución del producto

**v0.1:** construcción de las funcionalidades básicas del motor de analítica.

**v0.2:** diagnóstico del rendimiento temporal y espacial e identificación de riesgos.

**v1.0:** implementación de algoritmos optimizados e integración de los nuevos análisis comerciales.

### Decisiones finales

- Conservar los algoritmos originales para pruebas históricas.
- Utilizar únicamente implementaciones eficientes en producción.
- Evitar la modificación de los datos originales.
- Separar las mediciones experimentales de las estimaciones teóricas.
- Mantener una arquitectura modular.
- Documentar las restricciones y los casos borde.

### Verificación final

- Ejecución del reporte con datos originales: pendiente de confirmar.
- Ejecución con 10000 ventas: pendiente de confirmar.
- Ejecución con 100000 ventas: pendiente de confirmar.
- Comparación de rendimiento entre versiones: pendiente de confirmar.
- Clon limpio del repositorio: pendiente de confirmar.
- Publicación de la versión 1.0: pendiente de confirmar.

### Reflexión final

Durante el desarrollo se construyó un motor de analítica desde el modelado inicial de los datos hasta la implementación de estrategias avanzadas de resolución de problemas.

El proyecto permitió identificar que un algoritmo funcional no necesariamente es eficiente. Mediante la instrumentación y el análisis de complejidad fue posible reconocer operaciones redundantes y proponer soluciones más adecuadas.

El producto final integra los conocimientos de arreglos, objetos, ciclos, funciones, métodos de colección, estructuras clave-valor, complejidad algorítmica y control de versiones.

### Cierre

Café Origen Analítica v1.0.

Desarrollo académico — Riwi.