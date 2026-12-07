# Guía de entrevista técnica

Este proyecto comprueba flujos de OrangeHRM Starter con JavaScript, Cypress, Cucumber y Page Object Model. La rama original contenía dos escenarios. La versión actual tiene 36 casos trazables, de los cuales 25 se pueden ejecutar contra la demo compartida y 11 requieren un laboratorio local. La [matriz](TEST_CASES.md) relaciona identificador, prioridad, precondición, acción y resultado esperado.

## Recorre un caso de principio a fin

Abre [authentication.feature](../cypress/e2e/features/authentication.feature) y busca `AUTH-01`. El escenario declara que unas credenciales válidas deben llevar al usuario al Dashboard. Su ejecución sigue el mismo camino que el resto de la suite.

1. `npm test` ejecuta Cypress en Chrome. La [configuración](../cypress.config.js) indica dónde están los `.feature`, activa el aislamiento y registra el preprocesador de Cucumber con esbuild.
2. [target.js](../config/target.js) toma el destino y la suite. Compone la expresión de etiquetas, establece la URL y entrega las credenciales al entorno privado de Cypress.
3. Badeball convierte Gherkin en pruebas ejecutables. El texto de `When I sign in with the configured account` se enlaza con [authentication.steps.js](../cypress/e2e/step-definitions/authentication.steps.js).
4. [auth.js](../cypress/support/auth.js) lee las credenciales con `cy.env()` y llama a [login.page.js](../cypress/e2e/pages/login.page.js), que conoce los nombres HTML de los campos y el botón.
5. [shell.page.js](../cypress/e2e/pages/shell.page.js) verifica la ruta del Dashboard, su encabezado y el menú de la cuenta. Esas señales demuestran acceso autenticado. Cypress y Cucumber registran el resultado.

Puedes seguirlo con `npm test -- --spec cypress/e2e/features/authentication.feature --headed`. Abre luego `reports/cucumber.html` y compara el resultado del escenario con las verificaciones del código.

## Por qué usamos Cypress

Cypress nos permite manejar la interacción en un navegador real, encadenar consultas con assertions reintentables e inspeccionar solicitudes y respuestas en el mismo flujo. Sirve para verificar tanto un resultado visible como el efecto de una operación en el servidor. También genera capturas cuando falla un caso.

Los comandos se encolan y Cypress los ejecuta en orden. Una llamada a `cy.get()` devuelve una cadena de Cypress. Si necesitamos el valor resuelto, lo leemos en `.then()`, como en la respuesta de creación o cuando guardamos una ruta en el contexto del escenario. Las assertions basadas en DOM se colocan en `.should()` para aprovechar el reintento de la consulta.

Las pruebas de login parten de un navegador aislado y recorren el formulario. Otros escenarios restauran una sesión con `cy.session()`. Su función `validate` solicita el Dashboard protegido con redirecciones desactivadas para comprobar que el servidor todavía acepta la sesión. Al restaurarla, se visita el Dashboard explícitamente porque Cypress limpia la página entre escenarios.

## Cómo encajan Gherkin, BDD y Page Object Model

Gherkin expresa una precondición con `Given`, una interacción con `When` y un resultado observable con `Then`. Usamos esos elementos para convertir requisitos en ejemplos concretos. `Background` comparte precondiciones dentro de una feature. En login, un `Scenario Outline` aplica el mismo comportamiento a tres combinaciones de campos vacíos. Cada grupo de ejemplos tiene su propio ID para que se pueda rastrear una falla.

Las etiquetas describen destino, intención y alcance. `@demo` habilita lecturas, navegación y sesiones en la demo. `@local` exige un destino loopback y habilita escrituras y las comprobaciones REST. `@smoke` verifica los caminos básicos. `@sanity` concentra comprobaciones rápidas en áreas de cambio. `@regression` incluye toda la cobertura aplicable. `@e2e` identifica los recorridos en navegador y `@api` las comprobaciones REST directas. Un caso puede pertenecer a varias suites.

Cada _page object_ representa una pantalla o componente del producto. Por ejemplo, [employees.page.js](../cypress/e2e/pages/employees.page.js) sabe cómo abrir Add Employee, aplicar un filtro, localizar la fila correcta y operar su diálogo. El [step](../cypress/e2e/step-definitions/local-employees.steps.js) utiliza esas acciones para explicar el flujo y verificar el resultado. Si OrangeHRM cambia el HTML de la tabla, se puede corregir el selector en un lugar y volver a ejecutar los casos que lo usan.

## Cómo diseñamos y protegemos los datos

- **Riesgo.** Empieza por el fallo que quieres detectar. Para login importan credenciales válidas, credenciales inválidas y campos obligatorios. Para PIM importan una identidad única, la persistencia del alta y la eliminación del registro correcto.
- **Límites.** PIM-07 escribe 31 caracteres y comprueba el error. PIM-08 crea un registro con 30, comprueba los datos de la respuesta y confirma que la pantalla conserva el nombre completo. Los casos juntos prueban los dos lados del límite.
- **Selectores.** Preferimos `name="firstName"` cuando existe y el texto del enlace dentro de la navegación. Los campos sin nombre estable se localizan por etiqueta y se acotan a su grupo. La fila de empleado se busca por la celda que contiene el ID exacto. Las clases de OrangeHRM quedan encapsuladas en los page objects.
- **Sincronización.** Cypress espera la aparición de un elemento o reintenta una assertion cuando la vista se actualiza. `cy.wait('@employeeSearch')` espera la respuesta real para el ID consultado. La assertion siguiente revisa el estado del DOM. No hay pausas de duración fija.
- **Datos.** [test-data.json](../cypress/fixtures/test-data.json) contiene valores sintéticos y límites de entrada. El [helper de datos](../cypress/support/employee-data.js) genera un ID de diez caracteres y confirma que está libre. El caso usa la interfaz cuando el alta es parte del objetivo. Los demás casos que necesitan un empleado lo preparan por la API local.
- **Limpieza.** Un hook `After` usa el ID reservado y comprueba los nombres antes de borrar. Luego verifica que la búsqueda exacta devuelva cero resultados. El mismo flujo funciona si el escenario ya eliminó el registro. Si Cypress se interrumpe antes del hook, revisa el laboratorio de pruebas.
- **Alcance.** La configuración fija la demo pública y excluye las features locales. El soporte intercepta escrituras REST del navegador en modo demo. Las funciones de REST directo verifican el destino local. Las credenciales locales vienen de variables de entorno.

## Cómo depurar siguiendo la evidencia

1. Revisa la ruta, la feature y el ID del escenario en el HTML. Abre el log de Cypress y busca el primer comando que falló.
2. Si falla un selector, mira el DOM de la pantalla actual. En PIM-11, el primer intento encontró la fila y abrió la confirmación, pero el ámbito del selector para el botón no coincidía con el diálogo renderizado. La captura permitió localizar el punto exacto.
3. Si falla una operación de red, confirma método, endpoint, query, código HTTP y registro. En PIM-11 se verifican los IDs enviados en el `DELETE` y luego se consulta el ID de empleado de nuevo.
4. Si el resultado a veces cambia, busca una dependencia de estado o una operación pendiente. El cierre de sesión espera que el Dashboard deje de cargar para evitar invalidar la sesión mientras sus widgets todavía solicitan información.
5. Repite la feature afectada y después la suite aplicable. Conserva el primer resultado y la verificación posterior. [Resultados de validación](VALIDATION.md)

## GitHub Actions y reportes

[qa.yml](../.github/workflows/qa.yml) se activa con pull requests, pushes a las ramas configuradas y ejecución manual. Usa la versión indicada en `.node-version`, instala las dependencias con `npm ci` y corre ESLint y Prettier antes de preparar un laboratorio nuevo y ejecutar los 36 escenarios en Chrome.

La opción POSIX de Cypress devuelve un código distinto de cero cuando fallan pruebas. Bash tiene `pipefail` para que ese estado se conserve al copiar la salida a un log con `tee`. El paso con `always()` intenta subir las evidencias aunque falle el paso de Cypress. Cucumber produce HTML y NDJSON, y Cypress captura los fallos de navegador. Los artefactos se descargan desde el run de Actions cuando el workflow está publicado. La demo compartida tiene su propio workflow manual y publica resultados independientes.

## Problemas originales y decisiones de migración

| Antes                                                                    | En la rama de mejora                                                                                                       |
| ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| `npm test` imprimía un error antes de ejecutar Cypress.                  | Existen scripts reales para todo el alcance, smoke, sanity, regression, E2E y API.                                         |
| Login terminaba al pulsar el botón.                                      | El caso positivo exige la ruta protegida y el encabezado. Los negativos comprueban errores del formulario o redirecciones. |
| My Info tenía un paso comentado y una subida de archivo en la demo.      | Las features de lectura comparten el login. Las escrituras se hacen con perfiles sintéticos en un laboratorio.             |
| Los selectores dependían del orden de la lista de inputs.                | Los page objects encapsulan selectores por nombre, etiqueta, enlace o fila.                                                |
| El lockfile dependía de un preprocesador legado y bibliotecas obsoletas. | Cypress 16 usa Badeball 28 y esbuild, con Node 24 LTS como referencia. El lockfile se verifica mediante `npm ci`.          |
| No había documentación operativa, evidencias estructuradas ni CI.        | La documentación enlaza cada caso con su riesgo. El workflow genera evidencia y conserva el código de salida.              |

## Preguntas para practicar

### ¿Qué prueba que el login funciona?

AUTH-01 verifica el pathname del Dashboard y dos señales de la interfaz autenticada. El click inicia el flujo, mientras que la llegada al destino demuestra su resultado.

### ¿Cuál es la diferencia entre aislamiento y caché de sesión?

El aislamiento limpia la página y el estado del navegador entre escenarios. `cy.session()` guarda y restaura el estado de autenticación bajo una clave y lo valida antes de reutilizarlo. Cada escenario sigue visitando su pantalla.

### ¿Por qué salvaguardar búsquedas aunque ya puedas ver una tabla?

La tabla puede contener resultados de una consulta anterior. La espera observa el GET con el ID que acaba de ingresar el usuario, luego se comprueba el resultado esperado en la tabla.

### ¿Cuándo usarías API para preparar datos?

Cuando la creación solo establece la precondición. PIM-11 necesita un empleado antes de probar su eliminación, así que lo crea por API. PIM-10 usa el formulario porque el alta observable es parte del flujo que comprueba.

### ¿Qué cubre la frontera de 30 caracteres?

PIM-07 verifica el rechazo de 31 y PIM-08 verifica el guardado de 30 sin recorte. Un solo caso podría pasar incluso si la aplicación rechazara todos los nombres próximos al límite.

### ¿Qué impide que se borre un empleado de la demo?

La selección de destino excluye las features de escritura, las rutas de API directa verifican que el host sea loopback y el modo demo rechaza escrituras REST del navegador. Además, la limpieza valida la identidad del registro sintético.

### ¿Cómo distinguirías un defecto de producto y un problema de automatización?

Comprueba primero si los pasos, el dato y la observación corresponden al requisito. En QA-BASE-001, Cypress falló porque faltaba una implementación. El reporte de ejemplo sobre un empleado que permanece tras eliminarse requeriría reproducir el comportamiento en el producto.

### ¿Cómo extenderías el proyecto en una entrevista?

Elige un riesgo, agrega un caso trazable, inspecciona la pantalla o el contrato real y reutiliza los helpers existentes donde encajen. Para explicar el cambio, muestra el escenario, el selector o endpoint validado y la evidencia de ejecución.
