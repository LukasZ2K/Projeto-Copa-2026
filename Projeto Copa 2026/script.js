function calcularPorcentagem(total, coladas) {
    let porcentagem = (coladas / total) * 100;
    return porcentagem.toFixed(1);
}


function calcularFaltantes(total, coladas) {
    let faltantes = total - coladas;
    return faltantes;
}


function gerarStatusMensagem(porcentagem) {

    if (porcentagem < 50) {
        return "O álbum está no início, bora trocar!";
    }

    else if (porcentagem >= 50 && porcentagem < 100) {
        return "Falta pouco! Mais da metade já foi!";
    }

    else {
        return "ÁLBUM COMPLETO! Você é um mestre colecionador!";
    }
}


function calcularCustoEstimado(faltantes) {

    let pacotesNecessarios = Math.ceil(faltantes / 5);

    let custo = pacotesNecessarios * 5;

    return custo.toFixed(2);
}


function atualizarPainel() {

    let total = Number(document.getElementById("totalFigurinhas").value);

    let coladas = Number(document.getElementById("figurinhasColadas").value);

    let repetidas = Number(document.getElementById("figurinhasRepetidas").value);

    let porcentagem = calcularPorcentagem(total, coladas);

    let faltantes = calcularFaltantes(total, coladas);

    let mensagem = gerarStatusMensagem(Number(porcentagem));

    let custo = calcularCustoEstimado(faltantes);

    let resultado = document.getElementById("resultado");

    resultado.innerHTML =
        "<p><strong>Progresso:</strong> " + porcentagem + "%</p>" +

        "<p><strong>Figurinhas Faltantes:</strong> " + faltantes + "</p>" +

        "<p><strong>Figurinhas Repetidas:</strong> " + repetidas + "</p>" +

        "<p><strong>Custo Estimado:</strong> R$ " + custo + "</p>" +

        "<p><strong>Status:</strong> " + mensagem + "</p>";
}