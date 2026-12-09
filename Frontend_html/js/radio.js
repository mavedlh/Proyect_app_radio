// Lógica del reproductor de la emisora para Proyec_App_Radio
document.addEventListener("DOMContentLoaded", () => {
    const playBtn = document.getElementById("playRadioBtn");
    const audioStream = document.getElementById("audioStream"); // Asegúrate de tener un <audio id="audioStream" src="..."></audio> en tu HTML

    if (playBtn && audioStream) {
        let isPlaying = false;

        playBtn.addEventListener("click", () => {
            if (isPlaying) {
                audioStream.pause();
                playBtn.innerHTML = '<i class="fas fa-play"></i> Escuchar Emisora';
                isPlaying = false;
                console.log("Radio: Reproducción pausada.");
            } else {
                audioStream.play().then(() => {
                    playBtn.innerHTML = '<i class="fas fa-pause"></i> Pausar Emisora';
                    isPlaying = true;
                    console.log("Radio: Reproduciendo en vivo.");
                }).catch(error => {
                    console.error("Error al intentar reproducir el audio:", error);
                });
            }
        });
    }
});