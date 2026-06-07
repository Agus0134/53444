import SeguridadVisitor from "./SeguridadVisitor.js";

export default class CustomSeguridadVisitor extends SeguridadVisitor {

    visitDsl(ctx) {

        console.log("\n=== TRADUCCION A JAVASCRIPT ===\n");

        return this.visitChildren(ctx);
    }

    visitRegla(ctx) {

        const nombre = ctx.ID().getText();

        console.log("// Regla:", nombre);

        console.log(`
let intentoAccesoFueraHorario = true;

if (intentoAccesoFueraHorario) {
    console.log("Agregar usuario a lista negra");
}
`);

        return null;
    }
}