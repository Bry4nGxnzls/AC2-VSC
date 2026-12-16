// =========================================================================
// PLAYGROUND 2: NIVELL INTERMIG (7 TASQUES)
// Recorda: Pots accedir directament als elements HTML pel seu ID (ex: outT1.textContent...)
// =========================================================================

// =========================================================================
// BLOC 1: VALIDACIÓ D'INPUTS, CÀLCULS I CLASSES DINÀMIQUES
// =========================================================================

// TASCA 1: Calculadora d'IMC amb semàfor visual
btnT1.addEventListener('click', executarTasca1);

function executarTasca1() {
const inputPes = document.getElementById("inT1Pes");
    const inputAlcada = document.getElementById("inT1Alcada");
    const sortida = document.getElementById("outT1");

    const pes = Number(inputPes.value);
    const alcada = Number(inputAlcada.value);

    if (!pes || !alcada || pes <= 0 || alcada <= 0) {
        sortida.textContent = "Introdueix un pes i una alçada vàlids.";
        sortida.classList.remove("alerta-activa");
        return;
    }

    const imc = pes / (alcada * alcada);
    sortida.textContent = `El teu IMC és: ${imc.toFixed(2)}`;

    if (imc < 18.5 || imc > 25) {
        sortida.classList.add("alerta-activa");
    } else {
        sortida.classList.remove("alerta-activa");
    }
}
// TASCA 2: Control d'aforament d'un local (Màxim 5 persones)
    let persona = 0;
    let entrar = document.getElementById("btnT2Entrar");
    let sortir = document.getElementById("btnT2Sortir");

btnT2Entrar.addEventListener('click', entrarTasca2);
btnT2Sortir.addEventListener('click', sortirTasca2);

function entrarTasca2() {
    if (persona <5) {
    persona++;
}
        outT2.textContent = "Persones dins: " + persona + " / 5";

 if (persona === 5) {
    outT2.textContent = "AFORAMENT COMPLET";
    outT2.classList.add("alerta-activa");
}

}

function sortirTasca2() {
if (persona > 0){
persona--;
}
    outT2.textContent = "Persones dins: " + persona + " / 5";

if (persona < 5) {
    outT2.classList.remove("alerta-activa");
}

}

// TASCA 3: Validador de fortalesa de contrasenya
btnT3.addEventListener('click', executarTasca3);

function executarTasca3() {
    let contrasenya = document.getElementById("inT3Pass");
    let longitud = contrasenya.value.length;

    if (longitud < 6) {
        outT3.textContent = "Contrasenya feble";
        contrasenya.style.backgroundColor = "#fee2e2";
    }
    else if (longitud >= 6 && longitud <= 10) {
        outT3.textContent = "Contrasenya mitjana";
        contrasenya.style.backgroundColor = "#fef08a";
    }
    else {
        outT3.textContent = "Contrasenya forta";
        contrasenya.style.backgroundColor = "#dcfce7";
    }
}

// TASCA 4: Calculadora de descompte en botiga
btnT4.addEventListener('click', executarTasca4);

function executarTasca4() {
    let preu = Number(document.getElementById("inT4Preu").value);
    let codi = document.getElementById("inT4Codi").value.toUpperCase();

    let descompte = 0;

    if (preu > 50 && codi === "PROMO10") {
        descompte = 20;
    }
    else if (preu > 50 || codi === "PROMO10") {
        descompte = 10;
    }

    let total = preu - (preu * descompte / 100);

    outT4.textContent = "Descompte: " + descompte + "% | Total: " + total.toFixed(2) + " €";
}

// =========================================================================
// BLOC 2: BUCLES AMB LÒGICA CONDICIONAL I ACUMULADORS
// =========================================================================

// TASCA 5: Suma només dels números parells fins a N
btnT5.addEventListener('click', executarTasca5);

function executarTasca5() {
    let numero = Number(document.getElementById("inT5Numero").value);
    let suma = 0;

    for (let i = 1; i <= numero; i++) {
        if (i % 2 === 0) {
            suma = suma + i;
        }
    }

    outT5.textContent = "La suma dels nombres parells és: " + suma;
}

// TASCA 6: Taula de multiplicar amb destacat
btnT6.addEventListener('click', executarTasca6);

function executarTasca6() {
    let numero = Number(document.getElementById("inT6Numero").value);
    let resultat = "";

    for (let i = 1; i <= 10; i++) {
        let multiplicacio = numero * i;

        if (multiplicacio % 5 === 0) {
            resultat += numero + " x " + i + " = " + multiplicacio + " ⭐<br>";
        }
        else {
            resultat += numero + " x " + i + " = " + multiplicacio + "<br>";
        }
    }

    outT6.innerHTML = resultat;
}

// =========================================================================
// BLOC 3: VARIABLES D'ESTAT I JOCS DE LÒGICA
// =========================================================================

// TASCA 7: Endevina el número secret (1-10) amb límit de 3 intents
btnT7.addEventListener('click', executarTasca7);

const numeroSecret = 7;
let intents = 3;

btnT7.addEventListener('click', executarTasca7);

function executarTasca7() {
    let numero = Number(document.getElementById("inT7Intent").value);

    if (numero === numeroSecret) {
        outT7.textContent = "Correcte! Has endevinat el número!";
        btnT7.disabled = true;
    }
    else {
        intents--;

        if (intents === 0) {
            outT7.textContent = "Has esgotat els intents! El número era " + numeroSecret;
            btnT7.disabled = true;
        }
        else if (numero < numeroSecret) {
            outT7.textContent = "El número secret és més alt. Et queden " + intents + " intents.";
        }
        else {
            outT7.textContent = "El número secret és més baix. Et queden " + intents + " intents.";
        }
    }
}