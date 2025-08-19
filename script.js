let numeroAletorio = Math.floor(Math.random() * 100) + 1;
let tentativa = 5

function enviarChute() {

    let dicas = document.getElementById("dicas");
    let resultado = document.getElementById("resultado");
    let palpite = parseInt(document.getElementById("palpite").value);
    let tentativasRestantes = document.getElementById("tentativas")
    if (palpite < 1 || palpite > 100) {
        resultado.textContent = "Valor inválido";
        return
    }

    if (palpite === numeroAletorio) {
        resultado.textContent = "Você acertou, parabéns";
        return;

    }
    else {
        tentativa--;
    }
    if (tentativa <= 0) {
        resultado.textContent = "O valor era " + numeroAletorio + ". Tente novamente.";
        tentativasRestantes.textContent = "Acabaram as tentativas";
        return;
    }

    if (numeroAletorio < palpite) {
        resultado.textContent = "O valor é menor do que " + palpite;
        tentativasRestantes.textContent = tentativa + " tentativas restantes";
    }
    else if (numeroAletorio > palpite) {
        resultado.textContent = "O valor é maior que " + palpite;
        tentativasRestantes.textContent = tentativa + " tentativas restantes";
    }
}   