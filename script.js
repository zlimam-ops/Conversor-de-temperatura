const inputTemp = document.getElementById('temperatura');
const btnConvertir = document.getElementById('btnConvertir');
const errorMsg = document.getElementById('error');
const resultado = document.getElementById('resultado');
const fahrenheitEl = document.getElementById('fahrenheit');
const estadoCaja = document.getElementById('estadoCaja');
const estadoEl = document.getElementById('estado');
const descripcionEl = document.getElementById('descripcion');

// Fórmula: F = C * 9/5 + 32
function aFahrenheit(celsius) {
    return celsius * 9 / 5 + 32;
}

// Estado del agua según la gráfica de enfriamiento
function obtenerEstado(c) {
    if (c > 100) {
        return { clase: 'gas', nombre: 'Gas', desc: 'Vapor de agua (por encima de 100 °C).' };
    }
    if (c === 100) {
        return { clase: 'transicion', nombre: 'Condensación', desc: 'A 100 °C el gas y el líquido coexisten.' };
    }
    if (c > 0) {
        return { clase: 'liquido', nombre: 'Líquido', desc: 'Agua líquida (entre 0 °C y 100 °C).' };
    }
    if (c === 0) {
        return { clase: 'transicion', nombre: 'Solidificación', desc: 'A 0 °C el líquido y el sólido coexisten.' };
    }
    return { clase: 'solido', nombre: 'Sólido', desc: 'Hielo (por debajo de 0 °C).' };
}

function convertir() {
    const valor = inputTemp.value.trim();
    errorMsg.textContent = '';

    if (valor === '' || isNaN(Number(valor))) {
        resultado.classList.add('oculto');
        errorMsg.textContent = 'Escribe un número válido para convertir.';
        return;
    }

    const celsius = Number(valor);

    if (celsius < -273.15) {
        resultado.classList.add('oculto');
        errorMsg.textContent = 'La temperatura no puede ser menor que -273.15 °C (cero absoluto).';
        return;
    }

    const fahrenheit = aFahrenheit(celsius);
    const estado = obtenerEstado(celsius);

    fahrenheitEl.textContent = fahrenheit.toFixed(2) + ' °F';
    estadoEl.textContent = estado.nombre;
    descripcionEl.textContent = estado.desc;

    // Reinicia la clase para repetir la animación y aplicar el color
    estadoCaja.className = 'estado';
    void estadoCaja.offsetWidth;
    estadoCaja.classList.add(estado.clase);

    resultado.classList.remove('oculto');
}

btnConvertir.addEventListener('click', convertir);
inputTemp.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') {
        convertir();
    }
});