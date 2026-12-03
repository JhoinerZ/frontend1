// PR = PRESTAMO HERRAMIENTAS
const USUARIO_ADMIN_PR = "JhoinerMartillo"
const CONTRASENA_ADMIN_PR = "LlaveInglesa1";
let herramientas = []
let esta_logueado = ingresoAlSistema()

if(esta_logueado){
    
    let opcion = 0 
    
    do {
        let opcion_ingresada = parseInt(prompt("Ingrese la opcion que desea realizar: \n1. Agregar una herramienta. \n2. Ver las herramientas disponibles \n3. Salir"));
        if(opcion_ingresada != 1 && opcion_ingresada != 2 && opcion_ingresada != 3){
        alert("Ingrese una opción valida")
        }else{
            opcion = opcion + opcion_ingresada
            console.log(opcion);
        }
                
        switch (opcion) {
            case 1:
                let nombre_herramienta = prompt("Ingrese el nombre de la herramienta");
                herramientas.push(nombre_herramienta)
                opcion = 0
                break;
            case 2:
                alert(herramientas);
                opcion = 0
                break;
            case 3:
                alert("Gracias por usar el sitema, hasta pronto")
                break;
        
            default:
                break;
        }
    } while (opcion != 3);

}

function ingresoAlSistema(){
    let intentos = 3;
    do {
        let usuario_ingresado = prompt("Ingrese el usuario para el ingreso");
        let contraseña_ingresada = prompt("Ingrese la contraseña para el ingreso");
        if (usuario_ingresado === USUARIO_ADMIN_PR && contraseña_ingresada === CONTRASENA_ADMIN_PR) {
            alert("Bienvenido al sistema")
            break
        } else {
            intentos--
            alert(`Credenciales incorrectas te quedan ${intentos} intentos.`)
        }
    } while (intentos != 0);
    if (intentos === 0) {
        alert("Sitema bloqueado, comuniquese con soporte")
        return false
    }else{
        return true
    }

}