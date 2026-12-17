const bola = document.getElementById('bo');
const sonidico = new Audio('media/papel.mp3');
var abierto = false;
const precarga = new Image();
precarga.src = 'media/blep.png';

bola.addEventListener('click', clicado);

function clicado() {
    if (!abierto) {
        bola.src = precarga.src;
        bola.setAttribute('height', '500');
        sonidico.play();
        abierto = true;
    }
}