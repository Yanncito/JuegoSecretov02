/*let titulo = document.querySelector('h1');
titulo.innerHTML = "Juego del Numero Secreto"
SE PUEDE HACER DE ESTA MANERA O LLAMANDO A UNA FUNCION (linea 8-13) */

/*let parrafo = document.querySelector("p");
parrafo.innerHTML = "Indica un numero del 1 al 10."*/

/* las funciones pueden recibir parametros

function AsignarTitulo(){
    let titulo = document.querySelector('h1');
    titulo.innerHTML = "Juego del Numero Secreto";
}

AsignarTitulo(); */

let NumeroGenerado = 0;
let intento = 1;
let ListaNumeroGenerado = [];
let NumeroMaximo = 10;
//alert(NumeroSecreto);


function AsignarElemento(elemento,texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function GenerarNumeroSecreto(){
    NumeroGenerado = Math.floor(Math.random()* NumeroMaximo)+1;
    console.log(NumeroGenerado);
    console.log(ListaNumeroGenerado);

    if (ListaNumeroGenerado.length == NumeroMaximo){
        AsignarElemento('p', 'Ya se Sortearon Todos los numeros Posibles!');
        return;
    }else{
        }if(ListaNumeroGenerado.includes(NumeroGenerado)){
            return GenerarNumeroSecreto();
        }else{
            ListaNumeroGenerado.push(NumeroGenerado);
            return NumeroGenerado;
        }
}

    //Si el Numero generado ESTA INCLUIDO en la lista, hacemos una cosa SINO hacemos otra.
    

function VerificarIntento(){
    let NumeroUsuario = parseInt(document.getElementById('ValorUsuario').value);
    if (NumeroUsuario === NumeroGenerado){
        AsignarElemento(`p`,`Acertaste al Numero en ${intento} ${(intento == 1) ? 'vez': 'veces'}!`);
        //Este document es para remover atributos de los elementos.
        document.getElementById('reiniciar').removeAttribute('disabled');
    }else{
        //El Usuario NO Acerto!
        if (NumeroUsuario > NumeroGenerado){
            AsignarElemento(`p`,`El Numero Secreto es Menor!`);
        } else{
            AsignarElemento(`p`,`El Numero Secreto es Mayor!`);
        }
        intento++;
        //LimpiarCaja es la funcion que utilizo para limpiar el input luego del error.
        LimpiarCaja();
    }
    return;
}

function LimpiarCaja(){
    let ValorCaja = document.querySelector('#ValorUsuario');
    ValorCaja.value = '';
}

function CondicionesIniciales(){
    AsignarElemento('h1', 'Juego del Numero Secreto');
    AsignarElemento('p', `Indica un numero del 1 al ${NumeroMaximo}.`);
    NumeroGenerado = GenerarNumeroSecreto();
    intento = 1;

}

function ReiniciarJuego(){
    //Esta funcion Limpia input 
    LimpiarCaja();
    //Indicar mensaje de inicio (Numeros)
    //Generar Numero Secreto
    //Inicializar el Contador o Numero de Intentos.
    CondicionesIniciales();
    //Deshabilitar el boton de Nuevo juego 
    document.querySelector('#reiniciar').setAttribute('disabled', 'true');

}

CondicionesIniciales();


    
    










































/*
function verificarNumero(numero) {
if (numero > 0) {
    console.log("El número es positivo.");
} else if (numero < 0) {
    console.log("El número es negativo.");
} else {
    console.log("El número es cero.");
}
}
*/


