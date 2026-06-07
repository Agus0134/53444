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
        input = fs.readFileSync('input.txt', 'utf8');
    } catch (err) {
        // Si no es posible leer el archivo, solicitar la entrada del usuario por teclado
        input = await leerCadena(); // Simula lectura síncrona
        console.log(input);
    }

    // Proceso la entrada con el analizador e imprimo el arbol de analisis en formato texto
    let inputStream = CharStreams.fromString(input);
    let lexer = new SeguridadLexer(inputStream);
    let tokenStream = new CommonTokenStream(lexer);
    tokenStream.fill();

console.log("\nTABLA DE TOKENS");

tokenStream.tokens.forEach(token => {

    if(token.type !== -1){

        console.log(
            token.text,
            " -> ",
            SeguridadLexer.symbolicNames[token.type]
        );

    }

});

    let parser = new SeguridadParser(tokenStream);
    let tree = parser.dsl();
    
    // Verifico si se produjeron errores
    if (parser.syntaxErrorsCount > 0) {
        console.error("\nSe encontraron errores de sintaxis en la entrada.");
    } 
    else {
        console.log("\nEntrada válida.");
        const cadena_tree = tree.toStringTree(parser.ruleNames);
        console.log(`Árbol de derivación: ${cadena_tree}`);
        const visitor = new CustomSeguridadVisitor();
        visitor.visit(tree);

        // Utilizo un listener y un walker para recorrer el arbol e indicar cada vez que reconoce una sentencia (stat)
        //const listener = new CustomCalculatorListener();
        // ParseTreeWalker.DEFAULT.walk(listener, tree);

        // Utilizo un visitor para visitar los nodos que me interesan de mi arbol
       // const visitor = new CustomCalculatorVisitor();
        //visitor.visit(tree);   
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

// Ejecuta la función principal
main();
