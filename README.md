# Zerulur: elecciones al consejo — laboratorio de testing

API REST de las elecciones de Zerulur. **La aplicación ya está escrita; lo que falta son los tests.**

El enunciado completo (especificación, reglas y casos de prueba) está en el documento del laboratorio.

## Puesta en marcha

```bash
npm install                # instalar las dependencias
npm test                   # ejecutar todos los tests
npm run test:coverage      # tests + informe de cobertura
```

Para probar la API a mano, el día de las elecciones es el 6 de diciembre de 2026, así que hoy los
colegios están cerrados. Por eso hay dos formas de arrancar el servidor con una hora fijada:

```bash
npm run start:open         # colegios abiertos (12:00)
npm run start:closed       # colegios cerrados (21:00)
```

## Qué hay que hacer

- Escribir los tests en los cuatro ficheros que ya existen:

| Fichero | Qué va dentro |
|---|---|
| `tests/unit/dni.validator.test.js` | `isValidDni` (regla 1) |
| `tests/unit/dhondt.test.js` | `filterByThreshold` y `allocateSeats` (reglas 6 y 7) |
| `tests/unit/election.service.test.js` | el servicio con el repositorio y el reloj simulados (reglas 1-4 y 8) |
| `tests/integration/elections.routes.test.js` | la API completa con SuperTest (códigos de estado y un flujo completo) |

- Rellenar el fichero `ERRORES.md` de la raíz, con la tabla de errores y las dos preguntas.

Los cuatro ficheros tienen ahora un `test.todo`: sustituidlo por vuestros tests.

## Aviso

Escribid los tests a partir de la **especificación**, no leyendo el código: hay errores escondidos y,
si esperáis lo que hace el código, los copiaréis a los tests y todo saldrá verde.
