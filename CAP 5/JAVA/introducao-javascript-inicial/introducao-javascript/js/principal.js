var titulo = document.querySelector(".titulo");
//console.log(titulo.textContent);
titulo.textContent = "Aparecida Nutricionista";

//var paciente = document.querySelector("#primeiro-paciente");

//var tdPeso = document.querySelector(".info-peso");
//var peso = tdPeso.textContent;

//var tdAltura = document.querySelector(".info-altura");
//var altura = tdAltura = tdAltura.textContent;

//var tdImc = document.querySelector(".info-imc");
//var imc = peso / Math.pow(altura, 2);

//tdImc.textContent = imc.toFixed(2);

var pacientes = document.querySelectorAll(".paciente");

for (let i = 0; i < pacientes.length; i++) {
    var paciente = pacientes[i];

    var tdPeso = paciente.querySelector(".info-peso");
    var peso = tdPeso.textContent;

    var tdAltura = paciente.querySelector(".info-altura");
    var altura = tdAltura = tdAltura.textContent;   

    var tdImc = paciente.querySelector(".info-imc");

    var pesoEhValido = validaPeso(peso);
    var alturaEhValida = validaAltura(altura);


    if (!pesoEhValido) {
        tdImc.textContent = "Peso Inválido!";
        paciente.classList.add("paciente-invalido");
    }

    if (!alturaEhValida) {
        tdImc.textContent = "Altura inválida!";
        paciente.classList.add("paciente-invalido");
    }

    if (!pesoEhValido && !alturaEhValida) {
        tdImc.textContent = "Peso e altura inválidos!";
    }

    var tdImc = paciente.querySelector(".info-imc");
    if(pesoEhValido && alturaEhValida){
    var imc = calculaImc(peso, altura);
    tdImc.textContent = imc;
    }
}

function calculaImc(peso, altura){
    var imc = 0;
    var imc = peso / Math.pow(altura, 2);
    return imc.toFixed(2);
}

function validaPeso(peso){
    if(peso > 0 && peso <= 595){
        return true;
    }else{
        return false;
    }
}

function validaAltura(altura){
    if (altura > 0 && altura <= 2.72){
          return true;
    }else{
        return false;
    }
}
