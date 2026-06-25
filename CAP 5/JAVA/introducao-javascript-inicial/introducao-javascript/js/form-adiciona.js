var botaoAdicionar = document.querySelector("#adicionar-paciente");

//botaoAdicionar.addEventListener("click", function (event){
//    event.preventDefault();
//    console.log("Fui clicado!");
//})

botaoAdicionar.addEventListener("click", function (event){
    event.preventDefault();
    
    var form = document.querySelector("#form-adiciona");
    var paciente = obtemPacienteDoFormulario(form);
    var erros = validaPaciente(paciente);

    if(erros.length > 0 ){
        console.log(erros);
        var ul = document.querySelector("#msg-erro");
        ul.innerHTML = "";
        erros.forEach(erro =>{
            var li =document.createElement("li");
            li.textContent = erro;
            ul.appendChild(li)
        })
        return;
    }

    adicionaPacienteNaTabela(paciente);

    var erros = document.querySelector("#msg-erro");
    erros.innerHTML = "";

    form.reset();

})

function obtemPacienteDoFormulario(form){
    return {
        nome: form.nome.value,
        peso: form.peso.value,
        altura: form.altura.value,
        gordura: form.gordura.value,
        imc: calculaImc(form.peso.value, form.altura.value)
    }                                   
    return paciente;
}

function montaTr(paciente){
    var pacienteTr =document.createElement("tr");
    pacienteTr.classList.add("paciente");

    pacienteTr.appendChild(montaTd(paciente.nome, "info-nome"));
    pacienteTr.appendChild(montaTd(paciente.peso, "info-peso"));
    pacienteTr.appendChild(montaTd(paciente.altura, "info-altura"));
    pacienteTr.appendChild(montaTd(paciente.gordura, "info-gordura"));
    pacienteTr.appendChild(montaTd(paciente.imc, "info-imc"));
    return pacienteTr;  
}

function montaTd(dado, classe){
    var td = document.createElement("td");
    td.classList.add(classe);
    td.textContent = dado;

    return td;
}    

function validaPaciente(paciente){
    var erros = [];

    if(paciente.nome.length == 0){
        erros.push("O nome do paciente é obrigatório!");
    }
    if(paciente.peso.length == 0){
        erros.push("O peso do paciente é obrigatório!");
    }   
    if(paciente.altura.length == 0){
        erros.push("A altura do paciente é obrigatória!");
    }
    if(paciente.gordura.length == 0){
        erros.push("A gordura do paciente é obrigatória!");
    }

    if(!validaPeso(paciente.peso)){
        erros.push("Peso inválido!");
    }
    if(!validaAltura(paciente.altura)){
        erros.push("Altura inválida!");
    }
    return erros;
}

function adicionaPacienteNaTabela(paciente){
    var pacienteTr = montaTr(paciente);
    var tabela = document.querySelector("#tabela-pacientes");
    tabela.appendChild(pacienteTr);
}
