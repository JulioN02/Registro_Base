// Módulo de Nombre Completo
const NombreCompleto = {
    init() {
        const nombres = document.getElementById('nombres');
        const apellidos = document.getElementById('apellidos');
        const nombreCompleto = document.getElementById('nombre_completo');
        
        const actualizar = () => {
            nombreCompleto.value = `${nombres.value.trim()} ${apellidos.value.trim()}`.trim();
        };
        
        nombres.addEventListener('input', actualizar);
        apellidos.addEventListener('input', actualizar);
    }
};

// Modulo de Usuario
const Usuario = {
    // Lista de usuarios que ya existen (simulando base de datos)
    usuariosExistentes: ['admin', 'user123', 'juan_perez', 'maria2024'],
    
    init() {
        // Buscar los elementos en el HTML
        const usuario = document.getElementById('usuario');
        const mensaje = document.getElementById('usuario-mensaje');
        
        usuario.addEventListener('input', () => {
            // Obtengo lo que escribio el usuario y quito espacios
            const valor = usuario.value.trim();
            
            // VALIDACION 1: Verifico que tenga al menos 3 caracteres
            if (valor.length < 3) return this.mostrarMensaje(mensaje, 'Minimo 3 caracteres', false);
            
            // VALIDACION 2: Verifico que no tenga mas de 20 caracteres  
            if (valor.length > 20) return this.mostrarMensaje(mensaje, 'Maximo 20 caracteres', false);
            
            // VALIDACION 3: Solo permite letras, numeros y guion bajo
            // ^[a-zA-Z0-9_]+$ significa: desde el inicio (^) hasta el final ($) solo estos caracteres
            if (!/^[a-zA-Z0-9_]+$/.test(valor)) return this.mostrarMensaje(mensaje, 'Solo letras, numeros y guion bajo (_)', false);
            
            // VALIDACION 4: No puede empezar con numero
            // ^[0-9] significa: que empiece con un numero
            if (/^[0-9]/.test(valor)) return this.mostrarMensaje(mensaje, 'No puede empezar con numero', false);
            
            // VALIDACION 5: Verifico que el usuario no exista ya
            // toLowerCase() convierte a minusculas para comparar sin importar mayusculas
            if (this.usuariosExistentes.includes(valor.toLowerCase())) return this.mostrarMensaje(mensaje, 'Usuario ya existe', false);
            
            // Si llego hasta aqui, el usuario es valido
            this.mostrarMensaje(mensaje, '✓ Usuario disponible', true);
        });
    },
    
    // Funcion helper para mostrar mensajes
    mostrarMensaje(elemento, texto, valido) {
        elemento.textContent = texto;  // Pongo el mensaje en el elemento
        elemento.style.color = valido ? 'green' : 'red';  // Verde si es válido, rojo si no
    }
};

// Módulo de Fecha de Nacimiento
const FechaNacimiento = {
    EDAD_MINIMA: 16,
    EDAD_MAXIMA: 100,
    
    init() {
        const fechaInput = document.getElementById('fecha_nacimiento');
        if (!fechaInput) return;
        
        this.crearElementos(fechaInput);
        this.agregarEventos(fechaInput);
    },
    
    crearElementos(fechaInput) {
        // Crear mensaje
        const mensaje = document.createElement('small');
        mensaje.id = 'fecha-mensaje';
        mensaje.style.cssText = 'display: block; margin-top: 5px;';
        
        // Crear campo edad oculto
        const edadInput = document.createElement('input');
        edadInput.type = 'hidden';
        edadInput.id = 'edad';
        edadInput.name = 'edad';
        
        fechaInput.parentNode.append(mensaje, edadInput);
    },
    
    agregarEventos(fechaInput) {
        fechaInput.addEventListener('change', () => {
            if (!fechaInput.value) return;
            
            const edad = this.calcularEdad(fechaInput.value);
            const esValida = this.validarEdad(edad);
            const mensaje = this.generarMensaje(edad, esValida);
            
            this.actualizarUI(edad, esValida, mensaje);
        });
    },
    
    calcularEdad(fechaNacimiento) {
        const hoy = new Date();
        const nacimiento = new Date(fechaNacimiento);
        let edad = hoy.getFullYear() - nacimiento.getFullYear();
        
        // Ajustar si no ha cumplido años este año
        const mesActual = hoy.getMonth();
        const mesNacimiento = nacimiento.getMonth();
        
        if (mesActual < mesNacimiento || 
           (mesActual === mesNacimiento && hoy.getDate() < nacimiento.getDate())) {
            edad--;
        }
        
        return edad;
    },
    
    validarEdad(edad) {
        return edad >= this.EDAD_MINIMA && edad <= this.EDAD_MAXIMA;
    },
    
    generarMensaje(edad, esValida) {
        if (edad < this.EDAD_MINIMA) return `Debes ser mayor de edad. Tu edad: ${edad} años`;
        if (edad > this.EDAD_MAXIMA) return 'Fecha no válida';
        return `✓ Edad válida: ${edad} años`;
    },
    
    actualizarUI(edad, esValida, mensaje) {
        const mensajeElement = document.getElementById('fecha-mensaje');
        const edadInput = document.getElementById('edad');
        
        mensajeElement.textContent = mensaje;
        mensajeElement.style.color = esValida ? 'green' : 'red';
        edadInput.value = esValida ? edad : '';
    },
    
    // API pública
    obtenerEdad() {
        const edadInput = document.getElementById('edad');
        return edadInput ? parseInt(edadInput.value) || null : null;
    }
};

// Modulo lugar de Procedencia
document.addEventListener("DOMContentLoaded", function () {
    // Listado de paises y ciudades en local
  const paisesYciudades = {
    "Colombia": ["Bogotá", "Medellín", "Cali", "Barranquilla", "Cartagena"],
    "México": ["Ciudad de México", "Guadalajara", "Monterrey", "Cancún"],
    "España": ["Madrid", "Barcelona", "Valencia", "Sevilla"],
    "Argentina": ["Buenos Aires", "Córdoba", "Rosario", "Mendoza"],
    "Estados Unidos": ["Nueva York", "Los Ángeles", "Miami", "Chicago"]
  };

  const paisSelect = document.getElementById("pais");
  const ciudadSelect = document.getElementById("ciudad");
  const ciudadPersonalizadaContainer = document.getElementById("ciudad-personalizada-container");
  const ciudadPersonalizadaInput = document.getElementById("ciudad-personalizada");

  // Cargar los países al cargar la página
  function cargarPaises() {
    paisSelect.innerHTML = '<option value="">-- Selecciona un país --</option>';
    for (const pais in paisesYciudades) {
      const option = document.createElement("option");
      option.value = pais;
      option.textContent = pais;
      paisSelect.appendChild(option);
    }
  }

  function cargarCiudades(paisSeleccionado) {
    ciudadSelect.innerHTML = '<option value="">-- Selecciona una ciudad --</option>';
    if (paisesYciudades[paisSeleccionado]) {
      paisesYciudades[paisSeleccionado].forEach(ciudad => {
        const option = document.createElement("option");
        option.value = ciudad;
        option.textContent = ciudad;
        ciudadSelect.appendChild(option);
      });

      // Agregamos la opción "Otro"
      const otroOption = document.createElement("option");
      otroOption.value = "otro";
      otroOption.textContent = "Otro";
      ciudadSelect.appendChild(otroOption);
    }

    // Al cambiar país, ocultar campo personalizado
    ciudadPersonalizadaContainer.style.display = "none";
    ciudadPersonalizadaInput.value = "";
  }

  ciudadSelect.addEventListener("change", function () {
    if (this.value === "otro") {
      ciudadPersonalizadaContainer.style.display = "block";
    } else {
      ciudadPersonalizadaContainer.style.display = "none";
      ciudadPersonalizadaInput.value = "";
    }
  });

  paisSelect.addEventListener("change", function () {
    cargarCiudades(this.value);
  });

  cargarPaises();
});

//Modulo Validaciones de Datos Registro
document.addEventListener('DOMContentLoaded', function () {
    // 1. Validación de teléfono con intl-tel-input
    const telefonoInput = document.querySelector('#telefono');
    if (telefonoInput) {
        const iti = window.intlTelInput(telefonoInput, {
            initialCountry: 'co',
            utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@17/build/js/utils.js'
        });

        telefonoInput.addEventListener('blur', function () {
            const num = iti.getNumber();
            if (iti.getSelectedCountryData().iso2 === 'co' && !/^(\+57)?3\d{9}$/.test(num)) {
                showError(telefonoInput, 'El número debe tener 10 dígitos para Colombia');
            }
        });

        telefonoInput.addEventListener('focus', () => hideError(telefonoInput));
    }

    // 2. Validación de email
    const emailInput = document.querySelector('#email');
    if (emailInput) {
        emailInput.addEventListener('blur', function () {
            const email = emailInput.value.trim();
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showError(emailInput, 'Correo no válido');
            } else {
                // Aquí puedes hacer una consulta a la base de datos si tienes backend
                // Ej: fetch('/validar-correo?email=' + email)
            }
        });
        emailInput.addEventListener('focus', () => hideError(emailInput));
    }
    // 3. Validación de contraseña
    const passInput = document.querySelector('#contraseña');
    if (passInput) {
        passInput.addEventListener('input', function () {
            const value = passInput.value;
            let mensaje = '';
            if (value.length < 8 || value.length > 20) {
                mensaje = 'La contraseña debe tener entre 8 y 20 caracteres';
            } else if (!/[0-9]/.test(value)) {
                mensaje = 'Debe contener al menos un número';
            } else if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(value)) {
                mensaje = 'Debe tener al menos un carácter especial';
            }

            if (mensaje) {
                showError(passInput, mensaje);
            } else {
                hideError(passInput);
            }
        });
    }
 // Funciones para mostrar errores
    // ========================
    function showError(input, message) {
        let error = input.nextElementSibling;
        if (!error || !error.classList.contains('error-msg')) {
            error = document.createElement('small');
            error.className = 'error-msg';
            input.parentNode.insertBefore(error, input.nextSibling);
        }
        error.textContent = message;
    }

    function hideError(input) {
        const error = input.nextElementSibling;
        if (error && error.classList.contains('error-msg')) {
            error.remove();
        }
    }
});

// Auto-inicializar Modulo
document.addEventListener('DOMContentLoaded', () => {
    NombreCompleto.init();
    Usuario.init();
    FechaNacimiento.init();
});

//Modulo para verificar que todo este correcto para enviar
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("form");
  const alerta = document.getElementById("alerta");
  const mensaje = document.getElementById("mensaje-alerta");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombres = document.getElementById("nombres").value.trim();
    const apellidos = document.getElementById("apellidos").value.trim();
    const usuario = document.getElementById("usuario").value.trim();
    const fechaNacimiento = document.getElementById("fecha_nacimiento").value;
    const pais = document.getElementById("pais").value;
    const ciudad = document.getElementById("ciudad").value;
    const ciudadPersonalizadaVisible = document.getElementById("ciudad-personalizada-container").style.display !== "none";
    const ciudadPersonalizada = document.getElementById("ciudad-personalizada").value.trim();
    const email = document.getElementById("email").value.trim();
    const contraseña = document.getElementById("contraseña").value.trim();

    const completo = nombres && apellidos && usuario &&
      fechaNacimiento && pais &&
      (ciudad !== "otro" || (ciudad === "otro" && ciudadPersonalizada)) &&
      email && contraseña;

    if (completo) {
      mostrarAlerta("✅ Registro satisfactorio", "success");
    } else {
      mostrarAlerta("⚠️ Por favor completa todos los campos obligatorios", "error");
    }
  });

  function mostrarAlerta(texto, tipo) {
    mensaje.textContent = texto;
    alerta.className = `alerta ${tipo}`;
    setTimeout(() => {
      alerta.classList.add("hidden");
    }, 4000); // Oculta la alerta luego de 4 segundos
  }
});
