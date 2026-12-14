
// Comece pelo HTML em src/index.html. O navegador transforma as tags em objetos do DOM.
// querySelector devolve o primeiro elemento que combina com o seletor CSS.
// O ponto procura uma classe, como .theme-toggle. A cerquilha procura um ID, como #cpf-state.
const themeToggle = document.querySelector('.theme-toggle');

// addEventListener registra uma função para executar a cada clique.
// toggle adiciona ou remove a classe no elemento <html>. O CSS muda as cores.
// O operador ternário escolhe 'light' ou 'dark' e localStorage guarda a preferência entre visitas.
themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');

    const isLight = document.documentElement.classList.contains('light-theme');

    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});


// Sorteia um algarismo. Math.random() produz um valor de 0 até menos de 1.
// Multiplicar por 10 e arredondar para baixo com Math.floor dá um inteiro de 0 a 9.
function gerarNumeroAleatorio() {
    return Math.floor(Math.random() * 10);
}

// Monta e devolve os 11 dígitos do CPF. Usar texto preserva os zeros à esquerda.
function gerarBaseCpf() {
    let cpf = '';

    // i começa em 0 e vai até 7. A cada volta, += concatena mais um dígito ao texto.
    for (let i = 0; i < 8; i++){
         cpf += gerarNumeroAleatorio();
    }

    // A sigla selecionada é a chave do objeto. Por exemplo, regioesCpf['SP'] vale 8.
    cpf += regioesCpf[estadoSelecionado.value];

    // A primeira conta recebe 9 dígitos. A segunda precisa também do primeiro verificador.
    const primeiroDigito = calcularPrimeiroDigito(cpf);
    cpf += primeiroDigito;
    const segundoDigito = calcularSegundoDigito(cpf);
    cpf += segundoDigito;

    return cpf;
}

// Guarda o próprio <select> para ler o valor atualizado quando o usuário gerar o CPF.
const estadoSelecionado = document.querySelector('#cpf-state');
// Ao trocar a UF, apenas registra a escolha no console do navegador para depuração.
estadoSelecionado.addEventListener('change', () => {
    console.log(estadoSelecionado.value);
});

// Tabela usada para escolher o 9º dígito. Várias UFs compartilham o mesmo código.
const regioesCpf = {
    AC: 2,
    AL: 4,
    AP: 2,
    AM: 2,
    BA: 5,
    CE: 3,
    DF: 1,
    ES: 7,
    GO: 1,
    MA: 3,
    MT: 1,
    MS: 1,
    MG: 6,
    PA: 2,
    PB: 4,
    PR: 9,
    PE: 4,
    PI: 3,
    RJ: 7,
    RN: 4,
    RS: 0,
    RO: 2,
    RR: 2,
    SC: 9,
    SP: 8,
    SE: 5,
    TO: 1
};

// Calcula o primeiro verificador do CPF a partir dos 9 dígitos da base.
function calcularPrimeiroDigito(cpf){
    let soma = 0;

    // Number converte cada caractere em número. O peso diminui de 10 a 2 conforme i aumenta.
    for (let i = 0; i < 9; i++){
        soma += Number(cpf[i]) * (10 - i);
    }

    // % calcula o resto da divisão. Se o resto for 0 ou 1, retorna 0. Senão, retorna 11 menos o resto.
    let resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}


// Calcula o segundo verificador usando os 10 primeiros dígitos, agora com pesos de 11 a 2.
function calcularSegundoDigito(cpf) {
    let soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }

    let resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
}

const botaoGerarCpf = document.querySelector('#generate-cpf');


// A cada clique, gera um CPF e consulta a opção de pontuação naquele instante.
// checked é um booleano. textContent escreve o resultado como texto no <output>.
botaoGerarCpf.addEventListener('click', () => {
    const cpfGerado = gerarBaseCpf();
    const resultadoCpf = document.querySelector('#cpf-result');
    const checkboxPontuacao = document.querySelector('#cpf-format');

    if (checkboxPontuacao.checked) {
        resultadoCpf.textContent = formatarCpf(cpfGerado);
    } else {
        resultadoCpf.textContent = cpfGerado;
    }
});


// Insere a máscara XXX.XXX.XXX-XX. slice inclui o início e exclui o fim.
// Por exemplo, slice(0, 3) pega os caracteres nas posições 0, 1 e 2.
function formatarCpf(cpf) {
    return cpf.slice(0, 3) + '.' +
           cpf.slice(3, 6) + '.' +
           cpf.slice(6, 9) + '-' +
           cpf.slice(9, 11);
}


const botaoCopiarCpf = document.querySelector('#copy-cpf');
// Guarda o SVG original como HTML para poder restaurar o desenho depois da cópia.
const iconeOriginalCpf = botaoCopiarCpf.innerHTML;

// Copia o CPF exatamente como aparece na tela. trim remove espaços nas pontas.
// Se o resultado estiver vazio, return encerra o clique antes de tentar copiar.
botaoCopiarCpf.addEventListener('click', async () => {
    const resultadoCpf = document.querySelector('#cpf-result');
    const cpf = resultadoCpf.textContent.trim();

    if (!cpf) {
        return;
    }

    // await espera a gravação terminar antes de mostrar o ícone verde.
    // Se o navegador bloquear a cópia, catch registra o erro no console.
    try {
        await navigator.clipboard.writeText(cpf);

        botaoCopiarCpf.innerHTML = `
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#22c55e"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
            >
                <path d="M5 12l4 4L19 6"/>
            </svg>
        `;

        botaoCopiarCpf.dataset.tooltip = 'Copiado!';
        botaoCopiarCpf.setAttribute('aria-label', 'Copiado!');

        // Cancela a restauração anterior para um segundo clique reiniciar a contagem.
        clearTimeout(botaoCopiarCpf.tempoRestauracao);

        // Após 2.000 ms, restaura o ícone, a dica visual e o nome lido por tecnologias assistivas.
        botaoCopiarCpf.tempoRestauracao = setTimeout(() => {
            botaoCopiarCpf.innerHTML = iconeOriginalCpf;
            botaoCopiarCpf.dataset.tooltip = 'Copiar CPF';
            botaoCopiarCpf.setAttribute('aria-label', 'Copiar CPF');
        }, 2000);

    } catch (erro) {
        console.error('Erro ao copiar CPF:', erro);
    }
});

// O validador lê o campo digitado e escreve a resposta em um parágrafo separado.
const botaoValidarCpf = document.querySelector('#validate-cpf-button');
const campoValidarCpf = document.querySelector('#validate-cpf-input');
const resultadoValidacaoCpf = document.querySelector('#validate-cpf-result');

// Ao clicar, replace remove tudo que não é dígito (\D). A opção g aplica a troca a todas as ocorrências.
// A validação é matemática e não consulta se existe um cadastro na Receita Federal.
botaoValidarCpf.addEventListener('click', () => {
    const cpfDigitado = campoValidarCpf.value.replace(/\D/g, '');


    // Sem dígitos, exibe o aviso, devolve o foco ao campo e interrompe o processamento.
    if (cpfDigitado.length === 0) {
        resultadoValidacaoCpf.textContent = '⚠ Digite um CPF!';

        resultadoValidacaoCpf.classList.remove('is-valid', 'is-invalid');
        resultadoValidacaoCpf.classList.add('is-empty');

        campoValidarCpf.focus();
        return;
    }

    // Só é possível comparar os dois verificadores se houver exatamente 11 dígitos.
    if (cpfDigitado.length !== 11) {
        mostrarResultadoCpf(false);
        return;
    }

    // A expressão captura o primeiro dígito e testa se ele se repete mais 10 vezes.
    // Os marcadores ^ e $ delimitam o texto inteiro. Isso rejeita sequências como 00000000000.
    if (/^(\d)\1{10}$/.test(cpfDigitado)) {
        mostrarResultadoCpf(false);
        return;
    }

    // Recalcula os verificadores e compara com as posições 9 e 10, pois os índices começam em zero.
    // O operador && exige que as duas comparações sejam verdadeiras.
    const primeiroDigito = calcularPrimeiroDigito(cpfDigitado.slice(0, 9));
    const segundoDigito = calcularSegundoDigito(cpfDigitado.slice(0, 10));

    if (
        Number(cpfDigitado[9]) === primeiroDigito &&
        Number(cpfDigitado[10]) === segundoDigito
    ) {
        mostrarResultadoCpf(true);
    } else {
        mostrarResultadoCpf(false);
    }
});



// Recebe true ou false, limpa as classes anteriores e escolhe a mensagem e a cor pelo CSS.
function mostrarResultadoCpf(valido) {
    resultadoValidacaoCpf.classList.remove(
        'is-valid',
        'is-invalid',
        'is-empty'
    );

    resultadoValidacaoCpf.textContent = valido
        ? 'CPF válido!'
        : 'CPF inválido!';

    resultadoValidacaoCpf.classList.add(
        valido ? 'is-valid' : 'is-invalid'
    );
}


/* ==========================================
   GERADOR DE CNPJ
========================================== */

// Esta função é executada imediatamente (IIFE). As funções e variáveis internas
// ficam isoladas, inclusive as que têm o mesmo nome no validador de CNPJ.
(() => {
    // Localiza os controles pelo ID, sem o # em getElementById, e registra os eventos.
    // Se faltar algum elemento, interrompe a inicialização para evitar acessos a null.
    function iniciarCnpj() {
        const botaoGerar = document.getElementById('generate-cnpj');
        const botaoCopiar = document.getElementById('copy-cnpj');
        const resultado = document.getElementById('cnpj-result');
        const checkboxPontuacao = document.getElementById('cnpj-format');

        if (!botaoGerar || !botaoCopiar || !resultado || !checkboxPontuacao) {
            console.error('CNPJ: elementos não encontrados no HTML.');
            return;
        }

        const iconeOriginal = botaoCopiar.innerHTML;

        // Usa o mesmo tooltip do botão Copiar CPF.
        botaoCopiar.dataset.tooltip = 'Copiar CNPJ';
        botaoCopiar.removeAttribute('title');

        // Recebe os dígitos e seus pesos. Multiplica os pares de mesma posição,
        // soma os produtos e usa o resto da divisão por 11 para devolver um verificador.
        function calcularDigito(numeros, pesos) {
            let soma = 0;

            for (let i = 0; i < pesos.length; i++) {
                soma += Number(numeros[i]) * pesos[i];
            }

            const resto = soma % 11;
            return resto < 2 ? 0 : 11 - resto;
        }

        // Gera um CNPJ numérico de teste. O array começa com oito algarismos aleatórios.
        // push acrescenta elementos ao final do array sem remover os anteriores.
        function gerarCnpj() {
            const numeros = [];

            for (let i = 0; i < 8; i++) {
                numeros.push(Math.floor(Math.random() * 10));
            }

            // Matriz 0001.
            numeros.push(0, 0, 0, 1);

            // Os oito números sorteados e o sufixo 0001 formam a base de 12 dígitos.
            const primeiroDigito = calcularDigito(
                numeros,
                [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            );

            numeros.push(primeiroDigito);

            // O primeiro verificador já está no array. Agora a conta usa 13 pesos.
            const segundoDigito = calcularDigito(
                numeros,
                [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            );

            numeros.push(segundoDigito);

            // join com separador vazio une todos os dígitos em uma única string.
            return numeros.join('');
        }

        // Os parênteses separam 14 dígitos em cinco grupos de tamanhos 2, 3, 3, 4 e 2.
        // Na substituição, $1 até $5 recuperam esses grupos e a pontuação entra entre eles.
        function formatarCnpj(cnpj) {
            return cnpj.replace(
                /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
                '$1.$2.$3/$4-$5'
            );
        }

        // Restaura o SVG, o texto da dica (data-tooltip) e o nome acessível do botão.
        function restaurarBotaoCopiar() {
            botaoCopiar.innerHTML = iconeOriginal;
            botaoCopiar.dataset.tooltip = 'Copiar CNPJ';
            botaoCopiar.setAttribute('aria-label', 'Copiar CNPJ');
        }

        // Mostra a confirmação de cópia com um SVG fixo e atualiza os textos do botão.
        function mostrarCopiado() {
            botaoCopiar.innerHTML = `
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#22c55e"
                    stroke-width="2.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                >
                    <path d="M5 12l4 4L19 6"/>
                </svg>
            `;

            botaoCopiar.dataset.tooltip = 'Copiado!';
            botaoCopiar.setAttribute('aria-label', 'Copiado!');

            clearTimeout(botaoCopiar.tempoRestauracao);

            // Programa a volta do botão original dois segundos depois da última cópia.
            botaoCopiar.tempoRestauracao = setTimeout(() => {
                restaurarBotaoCopiar();
            }, 2000);
        }

        // Tenta copiar o texto pela API da área de transferência em contexto seguro.
        // A função async devolve uma Promise que o evento de clique aguarda com await.
        async function copiarTexto(texto) {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(texto);
                return;
            }

            // Alternativa para ambientes locais sem HTTPS.
            const campo = document.createElement('textarea');

            // O campo temporário fica fora da tela para permitir selecionar o texto sem alterar o layout.
            campo.value = texto;
            campo.style.position = 'fixed';
            campo.style.left = '-9999px';

            document.body.appendChild(campo);
            campo.focus();
            campo.select();

            let copiado = false;

            // O bloco finally remove o campo mesmo que o comando de cópia falhe.
            try {
                copiado = document.execCommand('copy');
            } finally {
                campo.remove();
            }

            if (!copiado) {
                throw new Error('Falha ao copiar CNPJ.');
            }
        }

        // GERAR CNPJ
        // O clique gera um novo número e escolhe a versão com ou sem pontuação.
        botaoGerar.addEventListener('click', () => {
            const cnpj = gerarCnpj();

            resultado.textContent = checkboxPontuacao.checked
                ? formatarCnpj(cnpj)
                : cnpj;
        });

        // ATIVAR / DESATIVAR PONTUAÇÃO
        // Ao mudar a opção, reaproveita os mesmos 14 dígitos. Se ainda não há CNPJ, encerra.
        checkboxPontuacao.addEventListener('change', () => {
            const cnpj = resultado.textContent.replace(/\D/g, '');

            if (cnpj.length !== 14) {
                return;
            }

            resultado.textContent = checkboxPontuacao.checked
                ? formatarCnpj(cnpj)
                : cnpj;
        });

        // COPIAR CNPJ
        // Lê o texto exibido. Só mostra a confirmação se copiarTexto terminar com sucesso.
        botaoCopiar.addEventListener('click', async () => {
            const cnpj = resultado.textContent.trim();

            if (!cnpj) {
                return;
            }

            try {
                await copiarTexto(cnpj);
                mostrarCopiado();
            } catch (erro) {
                console.error('Erro ao copiar CNPJ:', erro);
            }
        });

        console.log('Gerador de CNPJ inicializado.');
    }

    // Se o HTML ainda está sendo lido, espera DOMContentLoaded. Caso contrário, inicia agora.
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarCnpj);
    } else {
        iniciarCnpj();
    }
})();




/* ==========================================
   VALIDADOR DE CNPJ
========================================== */

// Esta segunda IIFE cria um escopo próprio para os controles de validação.
(() => {
    // Conecta campo, botão e mensagem. A verificação inicial impede registrar eventos em elementos ausentes.
    function iniciarValidadorCnpj() {
        const botao = document.getElementById('validate-cnpj-button');
        const campo = document.getElementById('validate-cnpj-input');
        const resultado = document.getElementById('validate-cnpj-result');

        if (!botao || !campo || !resultado) {
            console.error('Validador CNPJ: elementos não encontrados.');
            return;
        }

        // Recalcula um verificador com os pesos recebidos. Esta versão pertence ao validador
        // e funciona independentemente da função de mesmo nome dentro do gerador.
        function calcularDigito(numeros, pesos) {
            let soma = 0;

            for (let i = 0; i < pesos.length; i++) {
                soma += Number(numeros[i]) * pesos[i];
            }

            const resto = soma % 11;
            return resto < 2 ? 0 : 11 - resto;
        }

        // Devolve um booleano. Exige 14 dígitos numéricos e rejeita sequências de um único dígito repetido.
        function validarCnpj(cnpj) {
            if (!/^\d{14}$/.test(cnpj)) {
                return false;
            }

            if (/^(\d)\1{13}$/.test(cnpj)) {
                return false;
            }

            // split separa os caracteres. map aplica Number a cada um para obter um array de números.
            const numeros = cnpj.split('').map(Number);

            // O primeiro cálculo usa a base de 12 dígitos. O segundo inclui o 13º dígito informado.
            // O retorno só será true se ambos coincidirem com os dígitos nas posições 12 e 13.
            const primeiroDigito = calcularDigito(
                numeros.slice(0, 12),
                [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            );

            const segundoDigito = calcularDigito(
                numeros.slice(0, 13),
                [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            );

            return (
                numeros[12] === primeiroDigito &&
                numeros[13] === segundoDigito
            );
        }

        // Esta é a função chamada pelo clique abaixo. Ela acessa resultado no escopo de iniciarValidadorCnpj,
        // limpa o estado anterior e mostra a mensagem correspondente ao booleano recebido.
        function mostrarResultado(valido) {
            resultado.classList.remove(
                'is-valid',
                'is-invalid',
                'is-empty'
            );

            resultado.textContent = valido
                ? 'CNPJ válido!'
                : 'CNPJ inválido!';

            resultado.classList.add(
                valido ? 'is-valid' : 'is-invalid'
            );
        }

        // Extrai apenas os números. Se o campo estiver vazio, mostra um aviso e dá foco ao campo.
        // Caso contrário, passa a resposta de validarCnpj diretamente para mostrarResultado.
        botao.addEventListener('click', () => {
            const cnpj = campo.value.replace(/\D/g, '');

            if (!cnpj) {
                resultado.textContent = '⚠ Digite um CNPJ!';

                resultado.classList.remove(
                    'is-valid',
                    'is-invalid'
                );

                resultado.classList.add('is-empty');
                campo.focus();
                return;
            }

            mostrarResultado(validarCnpj(cnpj));
        });

        // Ao pressionar Enter, cancela a ação padrão e simula o clique para reutilizar a validação.
        campo.addEventListener('keydown', (evento) => {
            if (evento.key === 'Enter') {
                evento.preventDefault();
                botao.click();
            }
        });
    }

    // Inicializa o validador quando os elementos do HTML já estão disponíveis.
    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            iniciarValidadorCnpj
        );
    } else {
        iniciarValidadorCnpj();
    }
})();


// Atenção ao escopo. Esta cópia global não é usada pelo clique do validador.
// Ela tenta atualizar a mensagem, mas resultado só existe dentro das funções de inicialização.
// Chamar esta versão diretamente causaria um ReferenceError nesta página.
function mostrarResultado(valido) {
    resultado.classList.remove(
        'is-valid',
        'is-invalid',
        'is-empty'
    );

    resultado.textContent = valido
        ? 'CNPJ válido!'
        : 'CNPJ inválido!';

    resultado.classList.add(
        valido ? 'is-valid' : 'is-invalid'
    );
}
