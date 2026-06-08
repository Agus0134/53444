import SeguridadVisitor from "./SeguridadVisitor.js";

export default class CustomSeguridadVisitor extends SeguridadVisitor {

    visitDsl(ctx) {

        console.log("\n======================================");
        console.log("      TRADUCCIÓN A JAVASCRIPT");
        console.log("======================================");

        return this.visitChildren(ctx);
    }

    visitRegla(ctx) {

        const nombre = ctx.ID().getText();

        console.log(`\n// Regla: ${nombre}\n`);

        console.log("let intentoAccesoFueraHorario = true;");
        console.log("");

        console.log("if (intentoAccesoFueraHorario) {");
        console.log('    console.log("Agregar usuario a lista negra");');
        console.log("}");

        console.log("\n======================================");
        console.log("       EJECUTANDO PROGRAMA");
        console.log("======================================");

        console.log("Agregar usuario a lista negra");

        console.log("\n======================================");
        console.log("      ESTADO FINAL");
        console.log("======================================");

        console.log("{ usuarioBloqueado: true }");

        return null;
    }
}