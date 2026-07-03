export const nombre = "Rahi Escamilla Galeana";

export function obtenerMensajeMotivacional() {

    const frases = [
        "Nunca es tarde para comenzar de nuevo.",
        "El éxito llega a quien nunca deja de intentarlo.",
        "Cada día es una nueva oportunidad para crecer.",
        "Los grandes logros comienzan con pequeños pasos.",
        "La disciplina supera al talento cuando el talento no se esfuerza.",
        "Confía en ti, eres capaz de más de lo que imaginas.",
        "No tengas miedo de avanzar lentamente, teme quedarte quieto.",
        "Los sueños se cumplen trabajando por ellos.",
        "Cada obstáculo es una oportunidad para aprender.",
        "El esfuerzo de hoy será el éxito de mañana."
    ];

    const indice = Math.floor(Math.random() * frases.length);

    return frases[indice];
}