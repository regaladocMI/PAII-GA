const elemento = document.getElementById("caja-arrastrable");
const caja = document.getElementById("caja");
const destino = document.getElementById("destino");

elemento.addEventListener("dragstart", evento => {
    evento.dataTransfer.setData("text/plain", elemento.id);
});

caja.addEventListener("dragover", evento => {
    evento.preventDefault();
});

destino.addEventListener("dragover", evento => {
    evento.preventDefault();
});

caja.addEventListener("drop", evento => {
    evento.preventDefault();

    const idElemento = evento.dataTransfer.getData("text/plain");
    const elementoArrastrado = document.getElementById(idElemento);

    if (elementoArrastrado) {
        caja.appendChild(elementoArrastrado);
    }
});

destino.addEventListener("drop", evento => {
    evento.preventDefault();

    const idElemento = evento.dataTransfer.getData("text/plain");
    const elementoArrastrado = document.getElementById(idElemento);

    if (elementoArrastrado) {
        destino.appendChild(elementoArrastrado);
    }
});