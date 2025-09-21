// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. 
// Aquí deberás desarrollar la lógica para resolver el problema.

// Descripción de la Actividad Practica Lógica de Programación
// En este desafio, desarrollaras una aplicacion que permita a los usuarios ingresar
// nombres de amigos en una lista para luego realizar un sorteo aleatorio y determinar
// quien es el "amigo secreto".

// El usuario debera agregar nombres mediante un campo de texto y un botón
// "Adicionar". Los nombres ingresados se mostrarán en una lista visible en la p+agina, y
// al finalizar, un botón "Sortear Amigo" seleccionará uno de los nombres de forma
// aleatoria, mostrando el resultaddo en pantalla.

// Funcionalidades:

// * Agregar nombres: Los usuario escribirán el nombre de un amigo en un campo
// de texto y lo agregarán a una lista visible al hacer click en "Adicionar".

// * Validar entrada: Si el campo de texto está vacío, el programa mostrará una
// alerta pidiendo un nombre válido.

// * Visualizar la lista: Los nombres ingresados aparecerán en una lista debajo del
// campo de entrada.

// * Sorte aleatorio: Al hacer click en el botón "Sortear Amigo", se seleccionará
// aleatoriamente un nombre de la lista y se mostrará en la página.

// ------------------------------------------------------------------------------------------------

// Declaración de variables

let amigos = [];

// funcion agregarAmigo, interactua con html para obtener un valor de la caja de entrada de texto,
// verifica que la cadena no sea un espacio vacio, en caso contrario entrega una advertencia.
// los valores son depositados en la variable arreglo 'amigos'.

function agregarAmigo() {
    let nombreIndividuo = document.getElementById('amigo').value.trim();
    if (nombreIndividuo != '' && nombreIndividuo.length > 0){
        amigos.push(nombreIndividuo);
        actualizarLista();
    } else {
        avisoInsertar();
    }
    document.getElementById('amigo').value = '';
    console.log(amigos);
    return;
}

function actualizarLista() {
    let lista = document.getElementById('listaAmigos');
    lista.innerHTML = '';
    for (let i= 0; i < amigos.length; i++) {
        lista.innerHTML += '<li>'+ amigos[i]+'</li>';
    }
    return;
}

function sortearAmigo() {
    if (amigos.length > 0) {
        let indice = parseInt(Math.floor(Math.random() * amigos.length));
        let amigoSorteado = amigos[indice];
        let resultado = document.getElementById('resultado');
        resultado.innerHTML = amigoSorteado;

        //bloquear boton despues del sorteo
        document.querySelector('.button-draw').setAttribute('disabled', 'true');
    } else {
        avisoInsertar();
    }
}

function avisoInsertar() {
    alert('Por favor, inserte un nombre');
}