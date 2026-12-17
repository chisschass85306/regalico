const bola = document.getElementById('bo');
const sonidico = new Audio('media/papel.mp3');
var abierto = false;

bola.addEventListener('click', clicado);

function clicado() {
    if (!abierto) {
        bola.src = 'media/blep.png';
        bola.setAttribute('height', '500');
        sonidico.play();
        abierto = true;
    }
}