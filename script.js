///constantes
const InputPalpite = document.getElementById('guess-input');
const botaoJogar = document.getElementById('guess-button');
const reiniciarJogada = document.getElementById('restart-button');
const mensagem = document.getElementById('message');
const tentativasRestantes = document.getElementById('attempts');
const listaPalpites = document.getElementById('guesses-list');

///Variaveis aleatorias
let numeroSecreto = Math.floor(Math.random() * 100) + 1;
let tentativas = 5;
let historicoDePalpites = [];

///função para atualizar o histórico visual
function atualizarHistorico() {
    listaPalpites.innerHTML = '';
    
    historicoDePalpites.forEach(function(numero) {
        const li = document.createElement('li');
        li.textContent = numero;
        listaPalpites.appendChild(li);
    });
}

///função principal do jogo
function VerificarTentativa() {
    const palpites = Number(InputPalpite.value);
    
    ///identificar se o número digitado está certo
    if (palpites < 1 || palpites > 100 || isNaN(palpites)) {
        mensagem.textContent = "Digite um número entre 1 e 100";
        return;
    }
    
    ///adicionar ao histórico
    historicoDePalpites.push(palpites);
    atualizarHistorico();
    tentativas--;
    
    ///definir se o palpite está certo ou errado
    if (palpites === numeroSecreto) {
        mensagem.textContent = "Parabéns, você acertou!";
        InputPalpite.disabled = true;
        botaoJogar.disabled = true;
    } else if (tentativas === 0) {
        mensagem.textContent = "Game Over! O número era " + numeroSecreto;
        InputPalpite.disabled = true;
        botaoJogar.disabled = true;
    } else if (palpites < numeroSecreto) {
        mensagem.textContent = "Muito baixo! Tente novamente.";
    } else {
        mensagem.textContent = "Muito alto! Tente novamente.";
    }
    
    tentativasRestantes.textContent = "Tentativas restantes: " + tentativas;
    InputPalpite.value = '';
    InputPalpite.focus();
}

///reiniciar o Jogo
function reiniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1;
    tentativas = 5;
    historicoDePalpites = [];
    InputPalpite.value = '';
    InputPalpite.disabled = false;
    botaoJogar.disabled = false;
    mensagem.textContent = '';
    tentativasRestantes.textContent = 'Tentativas restantes: 5';
    listaPalpites.innerHTML = '';
    InputPalpite.focus();
}

///eventos dos botões
botaoJogar.addEventListener('click', VerificarTentativa);
reiniciarJogada.addEventListener('click', reiniciarJogo);

///permitir jogar apertando Enter
InputPalpite.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        VerificarTentativa();
    }
});

///inicializar a mensagem de tentativas
tentativasRestantes.textContent = 'Tentativas restantes: 5';