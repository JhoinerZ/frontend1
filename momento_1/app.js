const USUARIO_ADMIN_PR = "JhoinerMartillo"
const CONTRASEÑA_ADMIN_PR = "LlaveInglesa1";

ingresoAlSistema()

function ingresoAlSistema(){
    let intentos = 3;
    do {
        let usuario_ingresado = prompt("Ingrese el usuario para el ingreso");
        let contraseña_ingresada = prompt("Ingrese la contraseña para el ingreso");
        if (usuario_ingresado === USUARIO_ADMIN_PR && contraseña_ingresada === CONTRASEÑA_ADMIN_PR) {
            alert("Bienvenido al sistema")
            break
        } else {
            intentos--
            alert(`Credenciales incorrectas te quedan ${intentos} intentos.`)
        }
    } while (intentos != 0);
    if (intentos === 0) {
        alert("Sitema bloqueado, comuniquese con soporte")
    }

}