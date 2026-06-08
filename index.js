import CustomSeguridadVisitor from "./CustomSeguridadVisitor.js";
import SeguridadLexer from "./SeguridadLexer.js";
import SeguridadParser from "./SeguridadParser.js";
import antlr4, { CharStreams, CommonTokenStream, ParseTreeWalker } from "antlr4";
import readline from 'readline';
import fs from 'fs';

async function main() {
    let input;
    // Intento leer la entrada desde el archivo input - en forma sincrona.
    try {
        const archivo = process.argv[2] || "input.txt";
input = fs.readFileSync(archivo, "utf8");

console.log("\nArchivo analizado:", archivo);
    } catch (err) {
        // Si no es posible leer el archivo, solicitar la entrada del usuario por teclado
        input = await leerCadena(); // Simula lectura síncrona
        console.log(input);
    }

    // Proceso la entrada con el analizador e imprimo el arbol de analisis en formato texto
    let inputStream = CharStreams.fromString(input);
    let lexer = new SeguridadLexer(inputStream);
    let errorLexico = false;
    lexer.removeErrorListeners();

   
    let lineaErrorLexico = 0;
    let columnaErrorLexico = 0;
    let mensajeErrorLexico = "";

lexer.addErrorListener({
    syntaxError(recognizer, offendingSymbol, line, column, msg) {

        errorLexico = true;
        lineaErrorLexico = line;
        columnaErrorLexico = column;
        mensajeErrorLexico = msg;
    }
});
    let tokenStream = new CommonTokenStream(lexer);
    tokenStream.fill();
    console.log("Cantidad de tokens:", tokenStream.tokens.length);
    

console.log("\n======================================");
console.log("        TABLA LEXEMA - TOKEN");
console.log("======================================");

tokenStream.tokens.forEach(token => {
    if(token.type !== -1){
        console.log(
            `Lexema: "${token.text}" -> Token: ${token.type}`
        );
    }
});

if(errorLexico){

    console.log("\n==================================");
    console.log("       ERROR DETECTADO");
    console.log("==================================");

    console.log("❌ ERROR LÉXICO");
    console.log(`📍 Línea: ${lineaErrorLexico}`);
    console.log(`📍 Columna: ${columnaErrorLexico}`);
    console.log(`💬 ${mensajeErrorLexico}`);

    return;
}

if(errorLexico){
    return;
}

let hayErrores = false;
let parser = new SeguridadParser(tokenStream);

parser.removeErrorListeners();
parser.addErrorListener({
    syntaxError(recognizer, offendingSymbol, line, column, msg) {

        hayErrores = true;

        console.log("\n==================================");
        console.log("       ERROR DETECTADO");
        console.log("==================================");
        console.log("❌ ERROR SINTÁCTICO");
        console.log(`📍 Línea: ${line}`);
        console.log(`📍 Columna: ${column}`);
        console.log(`💬 ${msg}`);
    }
});

let tree = parser.dsl();
    
    // Verifico si se produjeron errores
   if (hayErrores) {
    return;
} else {

    console.log("\n======================================");
    console.log("      ANÁLISIS DEL CÓDIGO FUENTE");
    console.log("======================================");
    console.log("\n✅ EL CÓDIGO ES CORRECTO");
    console.log("No se encontraron errores léxicos ni sintácticos.");
    const cadena_tree = tree.toStringTree(parser.ruleNames);
    console.log("\n======================================");
    console.log("         ÁRBOL SINTÁCTICO");
    console.log("======================================");

    console.log(cadena_tree);

    const visitor = new CustomSeguridadVisitor();
    visitor.visit(tree);

    console.log("\n======================================");
    console.log("          FIN DEL PROGRAMA");
    console.log("======================================");
}
}

function leerCadena() {
    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    return new Promise(resolve => {
        rl.question("Ingrese una cadena: ", (answer) => {
            rl.close();
            resolve(answer);
        });
    });
}
main();
