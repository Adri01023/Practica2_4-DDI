errores = new Set()

document.getElementById("btnReload").addEventListener("click", () => {
    location.reload()
})

function validarEdad() {
    campoEdad = document.getElementById("edad")
    msg = document.getElementById("msgEdad")
    if (campoEdad.value >= 16 && campoEdad.value <= 60) {
        campoEdad.setAttribute("class", "campo-ok")
        msg.textContent = ""
        errores.delete("Edad")
    } else {
        campoEdad.setAttribute("class", "campo-error")
        errores.add("Edad")
        msg.textContent = "Edad entre 16 y 60"
        msg.className = "msg msg-error"
    }
}

function validarCorreo() {
    campoEmail = document.getElementById("email")
    msg = document.getElementById("msgEmail")
    textoCorreo = campoEmail.value
    if (textoCorreo.includes("@") && textoCorreo.includes(".") && textoCorreo.length >= 6) {
        if (textoCorreo.includes("yahoo.")) {
            campoEmail.setAttribute("class", "campo-error")
            msg.textContent = "El correo no puede contener yahoo"
            msg.className = "msg msg-error"
            errores.add("Correo")
        } else {
            campoEmail.setAttribute("class", "campo-ok")
            msg.textContent = ""
            errores.delete("Correo")
        }
    } else {
        campoEmail.setAttribute("class", "campo-error")
        msg.className = "msg msg-error"
        msg.textContent = "Debe contener @ y . además de tener 6 carácteres como mínimo"
        errores.add("Correo")
    }
}

function validarCiclo() {
    msg = document.getElementById("msgCiclo")
    var ciclo = document.getElementById("ciclo")
    if (ciclo.value == "") {
        errores.add("Ciclo")
        msg.textContent = "Se debe seleccionar un ciclo"
        msg.className = "msg msg-error"
        ciclo.setAttribute("class", "campo-error")
    } else {
        ciclo.setAttribute("class", "campo-ok")
        msg.textContent = ""
        errores.delete("Ciclo")
    }
}

function validarCheckboxes() {
    var checkboxes = document.getElementsByName("modulos")
    msg = document.getElementById("msgMods")
    var contador = 0
    for (let index = 0; index < checkboxes.length; index++) {
        if (checkboxes[index].checked) {
            contador++
        }
    }

    if (contador < 2) {
        msg.textContent = "Selecciona al menos 2 módulos"
        msg.className = "msg msg-error"
        errores.add("Módulos")
    } else {
        msg.textContent = ""
        errores.delete("Módulos")
    }
}

function validarAcepto() {
    acepto = document.getElementById("acepto")
    msg = document.getElementById("msgAcepto")

    if (!acepto.checked) {
        msg.textContent = "Debes aceptar las condiciones"
        msg.className = "msg msg-error"
        errores.add("Condiciones")
    } else {
        msg.textContent = ""
        errores.delete("Condiciones")
    }
}

function mostrarResumen() {
    const nombre = document.getElementById("nombre").value
    const edad = document.getElementById("edad").value
    const email = document.getElementById("email").value
    const ciclo = document.getElementById("ciclo").value

    const modulos = []
    const checks = document.getElementsByName("modulos")
    for (let i = 0; i < checks.length; i++) {
        if (checks[i].checked) modulos.push(checks[i].value)
    }

    const resumen = `
Alumno: ${nombre} \n
Edad: ${edad} \n
Email: ${email} \n
Ciclo: ${ciclo} \n
Módulos: ${modulos}
    `

    const nuevaVentana = window.open()
    nuevaVentana.document.write("<body>" + resumen + "</body>")
}


function validacionFormulario() {
        errores.clear()

        validarEdad()
        validarCorreo()
        validarCiclo()
        validarCheckboxes()
        validarAcepto()
        log = document.getElementById("log")
        texto = ""

        if (errores.size > 0) {
            alert("No se ha podido enviar el cuestionario, consulta el log para más detalles")
            for (error of errores) {
                texto += error + "\n"
            }
            log.textContent = texto
            log.className = "msg msg-error"
            return false
        }
        alert("Formulario enviado con éxito")
        mostrarResumen()
        return true
}