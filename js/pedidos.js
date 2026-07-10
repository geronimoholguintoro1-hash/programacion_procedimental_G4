let codigoProducto = "";
let nombreProducto = "";
let direccion = "";
let nombreUsuario = "";
let cantidad = "";
let metodoPago = "";
let valorCancelar = "";
let telefono = "";

function ValidarDatos() {

    if (
        codigoProducto === "" ||
        nombreProducto === "" ||
        direccion === "" ||
        nombreUsuario === "" ||
        cantidad === "" ||
        metodoPago === "" ||
        valorCancelar === "" ||
        telefono === ""
    ) {
        Swal.fire("Error", "Todos los campos son obligatorios.", "error");
        return;
    }

    if (isNaN(codigoProducto)) {
        Swal.fire("Error", "El código no puede contener letras.", "error");
        return;
    }

    if (/\d/.test(nombreProducto)) {
        Swal.fire("Error", "El nombre no puede contener números.", "error");
        return;
    }

    if (/\d/.test(nombreUsuario)) {
        Swal.fire("Error", "El nombre del usuario no puede contener números.", "error");
        return;
    }

    if (isNaN(cantidad)) {
        Swal.fire("Error", "La cantidad no puede contener letras.", "error");
        return;
    }

    if (isNaN(valorCancelar)) {
        Swal.fire("Error", "El valor no puede contener letras.", "error");
        return;
    }

    if (isNaN(telefono)) {
        Swal.fire("Error", "El teléfono no puede contener letras.", "error");
        return;
    }

    console.log("=== PEDIDO ===");
    console.log("Código:", codigoProducto);
    console.log("Producto:", nombreProducto);
    console.log("Dirección:", direccion);
    console.log("Usuario:", nombreUsuario);
    console.log("Cantidad:", cantidad);
    console.log("Método Pago:", metodoPago);
    console.log("Valor:", valorCancelar);
    console.log("Teléfono:", telefono);

    Swal.fire("Correcto", "Datos válidos.", "success");
}