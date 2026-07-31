let ventas = "";
let fecha = "";
let ingresos = document.getElementById("ingresos").value;
let egresos = "";
let concepto = "";
let valor = "";

function ValidarDatos() {

    if (
        ventas === "" ||
        fecha === "" ||
        ingresos === "" ||
        egresos === "" ||
        concepto === "" ||
        valor === ""
    ) {
        Swal.fire("Error", "Todos los campos son obligatorios.", "error");
        return;
    }

    if (isNaN(ventas)) {
        Swal.fire("Error", "Las ventas no deben contener letras.", "error");
        return;
    }

    if (isNaN(ingresos)) {
        Swal.fire("Error", "Los ingresos no deben contener letras.", "error");
        return;
    }

    if (isNaN(egresos)) {
        Swal.fire("Error", "Los egresos no deben contener letras.", "error");
        return;
    }

    if (isNaN(valor)) {
        Swal.fire("Error", "El valor no debe contener letras.", "error");
        return;
    }

    console.log("=== CONTABILIDAD ===");
    console.log("Ventas:", ventas);
    console.log("Fecha:", fecha);
    console.log("Ingresos:", ingresos);
    console.log("Egresos:", egresos);
    console.log("Concepto:", concepto);
    console.log("Valor:", valor);

    Swal.fire("Correcto", "Datos válidos.", "success");
}