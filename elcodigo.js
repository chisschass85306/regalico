const bola = document.getElementById('bo');
const sonidico = new Audio('media/papel.mp3');
var abierto = false;
const precarga = new Image();
precarga.src = 'media/blep.png';
const cesese = new CSSStyleSheet();
document.adoptedStyleSheets = [...document.adoptedStyleSheets, cesese];

bola.addEventListener('click', clicado);

function clicado() {
    if (abierto) return;
    bola.src = precarga.src;
    bola.setAttribute('height', '500');
    cesese.replaceSync('#bo { cursor: default; }');
    bola.setAttribute('alt', 'Ei brother, ¿qué tal? Hace rato que no hablamos... ¿cómo va todo? Me he fijado en tu estado del WhatsApp y decidí darte un regalico. (P.D: Feliz navidad y feliz 2027)');
    sonidico.play();
    abierto = true;
}