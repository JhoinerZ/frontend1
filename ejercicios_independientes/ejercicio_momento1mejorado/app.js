// PR = PRESTAMO HERRAMIENTAS
/* const USUARIO_ADMIN_PR = "JhoinerMartillo"
const CONTRASENA_ADMIN_PR = "LlaveInglesa1"; */
let usuario_logueado = []
let herramientas = []
let usuarios = [
    {
        nombre_usuario: "JhoinerMartillo",
        contrasena: "LlaveInglesa1",
        rol: "admin"
    },
    {
        nombre_usuario: "Juanito",
        contrasena: "Juanito123",
        rol: "client"
    },
    {
        nombre_usuario: "Fernandez",
        contrasena: "Fernandez123",
        rol: "client"
    }
]
const validarUsuario = (usuarios) => {
    let usuario_ingresado = prompt("Ingrese el nombre de usuario")
    let usuario_encontrado
    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].nombre_usuario === usuario_ingresado) {
/*             console.log("El usuario existe"); */
            usuario_logueado.push(usuarios[i].nombre_usuario, usuarios[i].contrasena, usuarios[i].rol)
            usuario_encontrado = true
            break
        } else {
/*             console.log("El usuario no existe"); */
            usuario_encontrado = false
        }
    }
    if (usuario_encontrado) {
        return true
    } else {
        return false
    }
}
const validarContrasena = (usuario_logueado) => {
    let contrasena_ingresada = prompt("Ingrese la contraseña")
    let contrasena_encontrada
    for (let i = 0; i < usuario_logueado.length; i++) {
        if (usuario_logueado[i] === contrasena_ingresada) {
            contrasena_encontrada = true
            break
        } else {
            contrasena_encontrada = false
        }
    }
    if (contrasena_encontrada == true) {
/*         console.log("Variable cambiada a true"); */
        return true
    } else {
/*         console.log("Variable cambiada a false"); */
        return false
    }
}
const ObtenerRol = (usuario_logueado) => {
    let rol
    for (let i = 0; i < usuario_logueado.length; i++) {
        rol = usuario_logueado[2]
    }
    return rol
}
let intentos = 3;
do {

    if (validarUsuario(usuarios)) {
/*         console.log(usuario_logueado); */
        if (validarContrasena(usuario_logueado)) {
            alert("Bienvenido al sistema");
            let rol_del_sistema = ObtenerRol(usuario_logueado)
            limpiarArray(usuario_logueado)
            let opcion = 0
            switch (rol_del_sistema) {
                case "admin":
                    do {
                        let opcion_ingresada = parseInt(prompt("Ingrese la opcion que desea realizar: \n1. Agregar una herramienta. \n2. Ver las herramientas disponibles \n3. Salir"));
                        if (opcion_ingresada != 1 && opcion_ingresada != 2 && opcion_ingresada != 3) {
                            alert("Ingrese una opción valida")
                        } else {
                            opcion = opcion + opcion_ingresada
/*                             console.log(opcion); */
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
                    break;
                case "client":
                    do {
                        let opcion_ingresada = parseInt(prompt("Ingrese la opcion que desea realizar: \n1. Ver herramientas disponibles para alquilar. \n2. Alquilar una herramienta \n3. Salir"));
                        if (opcion_ingresada != 1 && opcion_ingresada != 2 && opcion_ingresada != 3) {
                            alert("Ingrese una opción valida")
                        } else {
                            opcion = opcion + opcion_ingresada
/*                             console.log(opcion); */
                        }

                        switch (opcion) {
                            case 1:
                                alert(herramientas);
                                opcion = 0
                                break;
                            case 2:
                                let nombre_herramienta = prompt("Ingrese el nombre de la herramienta que deseas alquilar");
                                alert("Herramienta alquilada correctamente")
                                opcion = 0
                                break;
                            case 3:
                                alert("Gracias por usar el sitema, hasta pronto")
                                break;

                            default:
                                break;
                        }
                    } while (opcion != 3);
                    break;

                default:
                    break;
            }

        } else {
            alert("Credenciales incorrectas");
            intentos--
        }
    } else {
        alert("Credenciales incorrectas");
        intentos--
    }

} while (intentos != 0)

/* let herramientas = []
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
        return false
    }else{
        return true
    }

} */

function limpiarArray(array) {
  array.length = 0; //
  return array;
}