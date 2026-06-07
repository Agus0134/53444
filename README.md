# Analizador DSL de Seguridad

## Requisitos

- Java 21
- Node.js
- ANTLR 4.13.2

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm start
```

## Funcionalidades

- Análisis léxico
- Análisis sintáctico
- Tabla de tokens
- Árbol de derivación
- Traducción a JavaScript

## Ejemplo

regla bloqueo {
cuando intentoAccesoFueraHorario
entonces agregarUsuarioAListaNegra
}

accion accionBloqueo {}