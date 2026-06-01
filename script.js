// Captura os elementos da interface do usuário
const tecnologiaSelect = document.getElementById('tecnologia');
const epiSelect = document.getElementById('epi');
const manejoSelect = document.getElementById('manejo');
const barraProgresso = document.getElementById('barraProgresso');
const resultadoTexto = document.getElementById('resultado');

// Função que calcula o índice de sustentabilidade
function calcularSustentabilidade() {
    let pontos = 20; // Pontuação mínima

    // Checa a tecnologia escolhida
    if (tecnologiaSelect.value === 'precisao') {
        pontos += 30;
    }

    // Checa o uso de equipamentos de proteção
    if (epiSelect.value === 'sim') {
        pontos += 25;
    }

    // Checa a estratégia de manejo adotada
    if (manejoSelect.value === 'mip') {
        pontos += 25;
    }

    // Ajusta o tamanho da barra no navegador
    barraProgresso.style.width = pontos + '%';

    // Regras lógicas para as cores e textos de resposta
    if (pontos <= 45) {
        barraProgresso.style.backgroundColor = '#e74c3c'; // Vermelho
        resultadoTexto.innerHTML = `⚠️ Alerta: Risco alto ao trabalhador e bioma local (${pontos} Pts)`;
        resultadoTexto.style.color = '#e74c3c';
    } else if (pontos > 45 && pontos < 100) {
        barraProgresso.style.backgroundColor = '#f39c12'; // Laranja
        resultadoTexto.innerHTML = `👍 Regular: Práticas seguras ativas, mas faltam tecnologias de precisão (${pontos} Pts)`;
        resultadoTexto.style.color = '#f39c12';
    } else {
        barraProgresso.style.backgroundColor = '#2ecc71'; // Verde
        resultadoTexto.innerHTML = `🌿 Perfeito: Modelo ideal do Agrinho atingido com sucesso! (${pontos} Pts)`;
        resultadoTexto.style.color = '#2ecc71';
    }
}

// Escuta as alterações que o usuário faz nos menus
tecnologiaSelect.addEventListener('change', calcularSustentabilidade);
epiSelect.addEventListener('change', calcularSustentabilidade);
manejoSelect.addEventListener('change', calcularSustentabilidade);

// Dispara o cálculo no momento exato em que a página carrega
calcularSustentabilidade();
