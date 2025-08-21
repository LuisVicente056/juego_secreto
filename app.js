let listaNumeroSorteados = [];
let numeroMaximo = 10;
let numeroSecreto = generarNumeroSecreto();
let intento = 1;


function AsignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento()
{
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    console.log(numeroDeUsuario === numeroSecreto);
    console.log(intento);
    if(numeroDeUsuario === numeroSecreto)
    {
       AsignarTextoElemento(`p`, `Acertaste el número ${intento} ${(intento === 1) ? 'vez' : 'veces'}`);
       document.getElementById('reiniciar').removeAttribute('disabled');
    }else
    {
        if(numeroDeUsuario > numeroSecreto)
        {
            AsignarTextoElemento('p' , 'El numero secretoes menor');
        }else
        {
            AsignarTextoElemento('p' , 'El numero secretoes mayor');
        }
        intento++;
        limpiarCaja();
    }


    return;
}

function limpiarCaja()
{
    let valorCaja = document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumeroSorteados);

    if (listaNumeroSorteados.length == numeroMaximo) {
        AsignarTextoElemento('p', 'Ya se sortearon todos los números posibles');
    } else {
        if (listaNumeroSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        } else {
            listaNumeroSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales()
{
    AsignarTextoElemento('h1', 'Juego de número secreto');
    AsignarTextoElemento('p', `Indica un número del 1 al ${numeroMaximo}`); 
    numeroSecreto = generarNumeroSecreto();
    intento = 1;

}

function reiniciarJuego(paras) 
{
    // limpiar la caja
    limpiarCaja();
    condicionesIniciales();

document.querySelector('#reiniciar').setAttribute('disabled', 'true');
}

condicionesIniciales();
