
// let titulo = document.querySelector("h1");
// let parrafo = document.querySelector("p");

// titulo.innerHTML = 'Bienvenido al Juego';
// parrafo.innerHTML = 'Ingresa un número por favor ';



let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;

function condicionesIniciales() {
    AsignarElementoTexto('h1','¡Bienvenido al Juego!');
    AsignarElementoTexto('p',`Ingresa un entre 1 y ${numeroMaximo}`);
    numeroSecreto= generaNumeroSecreto();
    intentos = 1;
}
function AsignarElementoTexto (elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function IntentontoDeNum(){
    alert('click sobre el boton');
}



function generaNumeroSecreto(){
 
    let numergenerado= Math.floor(Math.random()*numeroMaximo) +1;
   
     console.log(numergenerado);
     console.log(listaNumerosSorteados);
     if(numeroMaximo == listaNumerosSorteados.length){
      AsignarElementoTexto('p','Se ha llegado al maximo número de elementos' );  
     }
  
    else {
        // si el numero generado esta en la lista 
    if(listaNumerosSorteados.includes(numergenerado)){

        return generaNumeroSecreto();
    }

    else{
        listaNumerosSorteados.push(numergenerado);
        return numergenerado;
    }
    // fin else anidado

    } 
    // fin else
    } // fin de la funcion

function VerificarIntento(){
    let numeroUsuario = parseInt(document.getElementById('valorUsuario').value);
    if (numeroSecreto==numeroUsuario){
        AsignarElementoTexto('p',`Felicidades acertaste el numero en ${intentos} ${(intentos==1)? 'intento':'intentos'}` );
        document.getElementById('reiniciar').removeAttribute('disabled');
    }
    else{
        if(numeroSecreto<numeroUsuario){
            AsignarElementoTexto('p','El numero secreto es menor');

        }
        else{
            AsignarElementoTexto('p','El numero secreto es mayor');

        }
        intentos++;
        limpiarCaja();
    
        }

}

function limpiarCaja(){
    document.querySelector('#valorUsuario').value = '';

}


function reiniciarJuego() {
    // limpiar caja
    limpiarCaja();

    // indicar el intervalo de numeros
    // generar el numero aleatorio
    // reiniciar el contador 
    condicionesIniciales();

    // deshabilitar el boton de nuevo juego
    document.getElementById('reiniciar').setAttribute('disabled','true');

    

    
}

condicionesIniciales();
