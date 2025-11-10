// Aquí podrías agregar interacciones futuras, por ejemplo, animaciones de botones
document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('#interactivo button');
    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            btn.innerText = '¡Gracias por compartir!';
        });
    });
});
