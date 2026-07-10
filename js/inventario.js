// Variables
let codigoProducto = "";
let nombreProducto = "";
let cantidadProducto = "";
let descripcionProducto = "";
let marcaProducto = "";
let valorUnitario = "";
let categoriaProducto = "";
let ubicacionProducto = "";

function ValidarDatos() {

    if (
        codigoProducto === "" ||
        nombreProducto === "" ||
        cantidadProducto === "" ||
        descripcionProducto === "" ||
        marcaProducto === "" ||
        valorUnitario === "" ||
        categoriaProducto === "" ||
        ubicacionProducto === ""
    ) {
        Swal.fire("Error", "Todos los campos son obligatorios.", "error");
        return;
    }

    if (isNaN(codigoProducto)) {
        Swal.fire("Error", "El código no debe contener letras.", "error");
        return;
    }

    if (/\d/.test(nombreProducto)) {
        Swal.fire("Error", "El nombre no debe contener números.", "error");
        return;
    }

    if (isNaN(cantidadProducto)) {
        Swal.fire("Error", "La cantidad no debe contener letras.", "error");
        return;
    }

    if (/\d/.test(marcaProducto)) {
        Swal.fire("Error", "La marca no debe contener números.", "error");
        return;
    }

    if (isNaN(valorUnitario)) {
        Swal.fire("Error", "El valor unitario no debe contener letras.", "error");
        return;
    }

    if (/\d/.test(categoriaProducto)) {
        Swal.fire("Error", "La categoría no debe contener números.", "error");
        return;
    }

    console.log("=== INVENTARIO ===");
    console.log("Código:", codigoProducto);
    console.log("Nombre:", nombreProducto);
    console.log("Cantidad:", cantidadProducto);
    console.log("Descripción:", descripcionProducto);
    console.log("Marca:", marcaProducto);
    console.log("Valor:", valorUnitario);
    console.log("Categoría:", categoriaProducto);
    console.log("Ubicación:", ubicacionProducto);

    Swal.fire("Correcto", "Datos válidos.", "success");
}