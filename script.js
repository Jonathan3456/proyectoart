// Función para el botón de conciencia
function mostrarMensaje() {
    const acciones = [
        "Reduce el uso de plásticos.",
        "Apoya a refugios locales.",
        "No compres productos derivados de animales salvajes.",
        "Comparte información valiosa en tus redes."
    ];
    
    const randomAction = acciones[Math.floor(Math.random() * acciones.length)];
    
    alert("¡Tú puedes marcar la diferencia!\nAcción recomendada: " + randomAction);
}

// Log para confirmar que el JS está cargado
console.log("Página de conciencia animal cargada correctamente.");