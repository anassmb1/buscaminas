const botonJugar = document.getElementById('jugar');
const tablero = document.getElementById('tablero');
const contadorBanderas = document.getElementById('contadorBanderas')
const tamaño = document.getElementById('tamaño');
const dificultad = document.getElementById('dificultad');
const mensaje = document.getElementById('mensaje');
let numCeldas 
let numMinas 
let allCeldas


botonJugar.addEventListener('click', (e) => {
    e.preventDefault();
    numCeldas = tamaño.value ** 2
    numMinas = Math.floor(dificultad.value * numCeldas / 100);

    crearTablero(tamaño.value);
    allCeldas = document.querySelectorAll('.celda');    
    colocarMinas(numCeldas,allCeldas, numMinas);
    asignarNumeroBombasVecinas(allCeldas)

})


tablero.addEventListener('click', (e) => {
   detectarBomba (e.target,allCeldas,mensaje);
   let contadorMinas = Math.floor(dificultad.value * numCeldas / 100); 
   comprobarVictoria(allCeldas,contadorMinas,mensaje);
})

tablero.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    ponerBandera(e.target,contadorBanderas);
    
})

function crearTablero(tam) {
    tablero.innerHTML = '';
    tablero.style.gridTemplateColumns = `repeat(${tam}, 1fr)`;
    tablero.style.gridTemplateRows = `repeat(${tam}, 1fr)`;
    for (let i = 0; i < tam; i++) {
        for (let j = 0; j < tam; j++) {
            let nuevaCelda = document.createElement('div');
            nuevaCelda.classList = 'celda';
            nuevaCelda.dataset.x = j;
            nuevaCelda.dataset.y = i;
            nuevaCelda.dataset.bombasVecinas = '0';
            nuevaCelda.dataset.bandera = 'false';
            nuevaCelda.dataset.abierta = 'false';
            tablero.appendChild(nuevaCelda);
        }
    }
    contadorBanderas.textContent = `🚩:${numMinas}`
}

function colocarMinas(tam, celdas, minas) {
    let contador = 0;
    while (contador < minas) {
        let numAleatorio = Math.floor(Math.random() * tam);
        if (celdas[numAleatorio].dataset.bomba != 'true') {
            celdas[numAleatorio].dataset.bomba = 'true';
            contador += 1;
        }
    }
}

function asignarNumeroBombasVecinas(conjuntoCeldas) {
    for (let i = 0; i < conjuntoCeldas.length; i++) {
        let contador = 0
        for (let x = Number(conjuntoCeldas[i].dataset.x) - 1; x <= Number(conjuntoCeldas[i].dataset.x) + 1; x++) {
            for (let y = Number(conjuntoCeldas[i].dataset.y) - 1; y <= Number(conjuntoCeldas[i].dataset.y) + 1; y++) {
                for (let z = 0; z < conjuntoCeldas.length; z++) {
                    if (conjuntoCeldas[z].dataset.x == x && conjuntoCeldas[z].dataset.y == y) {
                        if (conjuntoCeldas[z].dataset.bomba === 'true') {
                            contador += 1;
                            conjuntoCeldas[i].dataset.bombasVecinas = contador;
                        }
                    }
                }
            }
        }
    }
}

function detectarBomba(celda,conjuntoCeldas,resultado) {
     if (celda.classList.contains('celda')) {
        if (celda.dataset.bomba === 'true') {
            for (let i = 0; i < conjuntoCeldas.length; i++) {
                if (conjuntoCeldas[i].dataset.bomba === 'true') {
                    conjuntoCeldas[i].textContent = '💣';
                }
            } resultado.textContent = 'GAME OVER'
        } else {
            if (celda.dataset.bombasVecinas === '0') {
        revelarCeldasVacias(celda, conjuntoCeldas);
        } else {
            celda.dataset.abierta = 'true';
            celda.textContent = Number(celda.dataset.bombasVecinas);
            }
        }
    }
}

function ponerBandera(objetivo,contador) {
    if (objetivo.classList.contains('celda')) {
        if (objetivo.dataset.bandera === 'false' && objetivo.dataset.abierta === 'false' && numMinas > 0) {
            objetivo.textContent = '🚩';
            objetivo.dataset.bandera = 'true';
            numMinas -= 1;
        } else if (objetivo.dataset.bandera === 'true' && objetivo.dataset.abierta === 'false') {
            objetivo.textContent = '';
            objetivo.dataset.bandera = 'false';
            numMinas +=1;
        }
        contador.textContent = `🚩:${numMinas}`
    }
}

function revelarCeldasVacias(objetivo, allCeldas) {
    if (objetivo.dataset.abierta === 'true' || objetivo.dataset.bandera === 'true') {
        return; 
    }
    objetivo.dataset.abierta = 'true';
    objetivo.textContent = Number(objetivo.dataset.bombasVecinas);

    if (objetivo.dataset.bombasVecinas === '0') {
        for (let x = Number(objetivo.dataset.x) - 1; x <= Number(objetivo.dataset.x) + 1; x++) {
            for (let y = Number(objetivo.dataset.y) - 1; y <= Number(objetivo.dataset.y) + 1; y++) {
                for (let z = 0; z < allCeldas.length; z++) {
                    if (allCeldas[z].dataset.x == x && allCeldas[z].dataset.y == y) {
                        revelarCeldasVacias(allCeldas[z], allCeldas);
                    }
                }            
            }
        }
    }
}

function comprobarVictoria(conjuntoCeldas,minas,resultado) {
    let contador = 0;
    for (let i = 0; i < conjuntoCeldas.length; i++) {
        if (conjuntoCeldas[i].dataset.abierta === 'true') {
            contador += 1;
            console.log(contador)
            debugger;
        }
    }  
    if (conjuntoCeldas.length - contador == minas ) {
        resultado.textContent = 'VICTORIA'
    } 
}