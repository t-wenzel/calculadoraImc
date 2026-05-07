 function calcularImc(peso, altura) {
    return peso / (altura*altura);
}

function pegarSituacao(imc) {
    if (imc < 18.5) {
        document.getElementById("situacaoDisplay").style.color = "#00ddaa";
        return "Abaixo do peso";
    } else if (imc >= 18.5 && imc < 25) {
        document.getElementById("situacaoDisplay").style.color = "#00bb22";
        return "Peso normal";
    } else if (imc >= 25 && imc < 30) {
        document.getElementById("situacaoDisplay").style.color = "#eebb00";
        return "Pré-obeso";
    } else if (imc >= 30 && imc < 35) {
        document.getElementById("situacaoDisplay").style.color = "#ff8800";
        return "Obesidade grau I";
    } else if (imc >= 35 && imc < 40) {
        document.getElementById("situacaoDisplay").style.color = "#ff5500";
        return "Obesidade grau II";
    } else if (imc >= 40) {
        document.getElementById("situacaoDisplay").style.color = "#ff0000";
        return "Obesidade grau III";
    }
}

function mostrarResultados() {
    let peso = document.getElementById("peso").value;
    let altura = document.getElementById("altura").value;
    document.getElementById("valorImcDisplay").innerHTML = calcularImc(peso, altura).toFixed(2);
    document.getElementById("situacaoDisplay").innerHTML = pegarSituacao(calcularImc(peso, altura));
}
