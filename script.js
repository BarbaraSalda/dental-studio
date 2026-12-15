

// CARRUSEL DE ESPECIALIDADES RESPONSIVE

const pista = document.getElementById("pista");
const anterior = document.getElementById("anterior");
const siguiente = document.getElementById("siguiente");

const indicadores = document.querySelector(
    ".especialidades .indicadores"
);

const totalTarjetas = pista.children.length;

let grupoActual = 0;

// Determinar cuántas tarjetas mostrar

function tarjetasEspecialidades() {

    if (window.innerWidth <= 600) {
        return 1;
    }

    if (window.innerWidth <= 1000) {
        return 2;
    }

    return 3;
}

// Calcular el número de grupos

function totalGruposEspecialidades() {

    return Math.ceil(
        totalTarjetas / tarjetasEspecialidades()
    );

}

// Actualizar posición del carrusel

function actualizarCarrusel() {

    const visibles = tarjetasEspecialidades();

    const inicio = Math.min(
        grupoActual * visibles,
        Math.max(0, totalTarjetas - visibles)
    );

    const desplazamiento = inicio * (100 / visibles);

    pista.style.transform =
        `translateX(-${desplazamiento}%)`;

    indicadores.querySelectorAll(".punto")
        .forEach((punto, indice) => {

            punto.classList.toggle(
                "activo",
                indice === grupoActual
            );

        });
}

// Crear indicadores automáticamente

function crearIndicadores() {

    indicadores.innerHTML = "";

    for (let i = 0; i < totalGruposEspecialidades(); i++) {

        const punto = document.createElement("button");

        punto.classList.add("punto");

        punto.setAttribute(
            "aria-label",
            `Grupo ${i + 1}`
        );

        punto.addEventListener("click", () => {

            grupoActual = i;
            actualizarCarrusel();

        });

        indicadores.appendChild(punto);
    }

    actualizarCarrusel();
}

// Flecha siguiente

siguiente.addEventListener("click", () => {

    grupoActual =
        (grupoActual + 1) % totalGruposEspecialidades();

    actualizarCarrusel();

});

// Flecha anterior

anterior.addEventListener("click", () => {

    grupoActual =
        (grupoActual - 1 + totalGruposEspecialidades())
        % totalGruposEspecialidades();

    actualizarCarrusel();

});

// Adaptar al cambiar el tamaño de pantalla

window.addEventListener("resize", () => {

    grupoActual = 0;
    crearIndicadores();

});

// Inicializar carrusel

crearIndicadores();



// CONTADORES ANIMADOS

const contadores = document.querySelectorAll(".contador");

function animarContador(contador) {

    const meta = Number(contador.dataset.meta);
    const duracion = 2000;
    const inicio = performance.now();

    function actualizarNumero(tiempoActual) {

        const progreso = Math.min(
            (tiempoActual - inicio) / duracion, 1
        );

        const cantidad = Math.floor(meta * progreso);

        contador.textContent =
            cantidad.toLocaleString("es-MX");

        if (progreso < 1) {
            requestAnimationFrame(actualizarNumero);
        }
    }

    requestAnimationFrame(actualizarNumero);
}

// Detectar cuando los contadores aparecen en pantalla

const observador = new IntersectionObserver((entradas) => {

    entradas.forEach(entrada => {

        if (entrada.isIntersecting) {

            if (!window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches) {
                animarContador(entrada.target);
            }

            observador.unobserve(entrada.target);
        }

    });

}, { threshold: 0.5 });

contadores.forEach(contador => {
    observador.observe(contador);
});


// CARRUSEL DE TESTIMONIOS

const pistaTestimonios =
    document.getElementById("testimonios-pista");

const anteriorTestimonio =
    document.getElementById("testimonio-anterior");

const siguienteTestimonio =
    document.getElementById("testimonio-siguiente");

const puntosTestimonios =
    document.querySelectorAll(".punto-testimonio");

let grupoTestimonios = 0;
let tarjetaTestimonio = 0;

const totalTestimonios = 6;

function tarjetasVisibles() {
    return window.innerWidth <= 600 ? 1 : 2;
}

function actualizarTestimonios() {

    const visibles = tarjetasVisibles();

    const desplazamiento =
        tarjetaTestimonio * (100 / visibles);

    pistaTestimonios.style.transform =
        `translateX(-${desplazamiento}%)`;

    grupoTestimonios =
        Math.floor(tarjetaTestimonio / 2);

    puntosTestimonios.forEach((punto, indice) => {

        punto.classList.toggle(
            "activo",
            indice === grupoTestimonios
        );

    });
}

// Botón siguiente

siguienteTestimonio.addEventListener("click", () => {

    tarjetaTestimonio =
        (tarjetaTestimonio + tarjetasVisibles())
        % totalTestimonios;

    actualizarTestimonios();
});

// Botón anterior

anteriorTestimonio.addEventListener("click", () => {

    tarjetaTestimonio =
        (tarjetaTestimonio - tarjetasVisibles()
        + totalTestimonios) % totalTestimonios;

    actualizarTestimonios();
});

// Indicadores inferiores

puntosTestimonios.forEach((punto, indice) => {

    punto.addEventListener("click", () => {

        tarjetaTestimonio = indice * 2;

        actualizarTestimonios();
    });
});

// Ajustar al cambiar el tamaño de la pantalla

window.addEventListener("resize", () => {

    if (tarjetasVisibles() === 2) {

        tarjetaTestimonio =
            Math.floor(tarjetaTestimonio / 2) * 2;
    }

    actualizarTestimonios();
});

// ACTUALIZAR AÑO DEL FOOTER

document.getElementById("anio-footer").textContent =
    new Date().getFullYear();



// MENÚ HAMBURGUESA

const botonMenu = document.getElementById(
    "menu-hamburguesa"
);

const menuMovil = document.getElementById("menu");

const iconoMenu = botonMenu.querySelector("i");

function cambiarMenu(abierto) {

    menuMovil.classList.toggle("activo", abierto);

    iconoMenu.classList.toggle("fa-bars", !abierto);
    iconoMenu.classList.toggle("fa-xmark", abierto);

    botonMenu.setAttribute("aria-expanded", abierto);

    botonMenu.setAttribute(
        "aria-label",
        abierto ? "Cerrar menú" : "Abrir menú"
    );
}

// Abrir y cerrar el menú

botonMenu.addEventListener("click", () => {

    cambiarMenu(
        !menuMovil.classList.contains("activo")
    );

});

// Cerrar al seleccionar una sección

menuMovil.querySelectorAll("a").forEach(enlace => {

    enlace.addEventListener("click", () => {

        cambiarMenu(false);

    });

});

// Cerrar al regresar al tamaño de computadora

window.addEventListener("resize", () => {

    if (window.innerWidth > 1000) {

        cambiarMenu(false);

    }

});
