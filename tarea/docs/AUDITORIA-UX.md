# Auditoría UX/UI – Registro de Mantenimiento de Vehículos

## 1. Descripción de la aplicación

La aplicación permite registrar los mantenimientos de vehículos ingresando la placa, el kilometraje y el tipo de mantenimiento (preventivo o correctivo).

El objetivo de esta auditoría es identificar problemas de usabilidad y proponer mejoras para facilitar el registro y la administración de los mantenimientos.

## 2. Evaluación de las heurísticas de Nielsen

| Heurística | Problema identificado | Mejora propuesta |
|---|---|---|
| Visibilidad del estado del sistema | Al registrar o eliminar un mantenimiento no aparece un mensaje de confirmación. | Incorporar mensajes visibles de éxito, error y eliminación. |
| Coincidencia entre el sistema y el mundo real | No se indica el formato esperado de la placa ni se explica que el kilometraje debe ser un valor positivo. | Agregar instrucciones y ejemplos junto a los campos. |
| Control y libertad del usuario | Al borrar un mantenimiento, este se elimina inmediatamente y no existe una opción para recuperarlo. | Solicitar confirmación y permitir deshacer la eliminación. |
| Prevención de errores | Se aceptan kilometrajes negativos y placas con formatos incorrectos. | Incorporar validaciones para evitar datos incorrectos. |
| Reconocimiento antes que recuerdo | Los campos utilizan únicamente textos de ejemplo (placeholders), que desaparecen al escribir. | Incorporar etiquetas visibles para identificar cada campo. |

## 3. Aplicación de las leyes de usabilidad

### Ley de Fitts
Se propone aumentar el tamaño de los botones y mejorar la separación entre ellos para facilitar su selección.

### Ley de Hick
Se mantendrán las opciones de mantenimiento preventivo y correctivo de manera sencilla, evitando decisiones innecesarias.

### Ley de Miller
Se organizará la información en secciones diferenciadas para facilitar la lectura y comprensión de los registros.

## 4. Conclusión de la auditoría

Al evaluar la aplicación original, identifiqué oportunidades de mejora en la validación de datos, la comunicación de resultados y el control de las acciones del usuario.

Con el rediseño se busca lograr una interfaz más clara, accesible y fácil de utilizar, evitando errores durante el registro de mantenimientos.
