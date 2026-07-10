let nombre = "";
let apellido = "";
let tipoDocumento = "";
let numeroDocumento = "";
let telefono = "";
let correo = "";
let genero = "";
let cargo = "";
let fechaNacimiento = "";
let contraseña = "";

function ValidarDatos() {

    if (
        nombre === "" ||
        apellido === "" ||
        tipoDocumento === "" ||
        numeroDocumento === "" ||
        telefono === "" ||
        correo === "" ||
        genero === "" ||
        cargo === "" ||
        fechaNacimiento === "" ||
        contraseña === ""
    ) {
        Swal.fire("Error", "Todos los campos son obligatorios.", "error");
        return;
    }

    if (/\d/.test(nombre)) {
        Swal.fire("Error", "El nombre no puede contener números.", "error");
        return;
    }

    if (/\d/.test(apellido)) {
        Swal.fire("Error", "El apellido no puede contener números.", "error");
        return;
    }

    if (isNaN(numeroDocumento)) {
        Swal.fire("Error", "El documento no puede contener letras.", "error");
        return;
    }

    if (telefono.length != 10 || isNaN(telefono)) {
        Swal.fire("Error", "El teléfono debe tener 10 dígitos.", "error");
        return;
    }

    if (!correo.includes("@")) {
        Swal.fire("Error", "Correo inválido.", "error");
        return;
    }

    if (contraseña.length < 8) {
        Swal.fire("Error", "La contraseña debe tener mínimo 8 caracteres.", "error");
        return;
    }

    console.log("=== USUARIO ===");
    console.log("Nombre:", nombre);
    console.log("Apellido:", apellido);
    console.log("Tipo Documento:", tipoDocumento);
    console.log("Documento:", numeroDocumento);
    console.log("Teléfono:", telefono);
    console.log("Correo:", correo);
    console.log("Género:", genero);
    console.log("Cargo:", cargo);
    console.log("Fecha Nacimiento:", fechaNacimiento);
    console.log("Contraseña:", contraseña);

    Swal.fire("Correcto", "Datos válidos.", "success");
}