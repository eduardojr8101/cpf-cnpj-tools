
const themeToggle = document.querySelector('.theme-toggle');

themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light-theme');

    const isLight = document.documentElement.classList.contains('light-theme');

    localStorage.setItem('theme', isLight ? 'light' : 'dark');
});


function gerarNumeroAleatorio() {
    return Math.floor(Math.random() * 10);
}

function gerarBaseCpf() {
    let cpf = '';

    for (let i = 0; i < 8; i++){
         cpf += gerarNumeroAleatorio();
    }

    cpf += regioesCpf[estadoSelecionado.value];

    const primeiroDigito = calcularPrimeiroDigito(cpf);
    cpf += primeiroDigito;
    const segundoDigito = calcularSegundoDigito(cpf);
    cpf += segundoDigito;

    return cpf;
}

const estadoSelecionado = document.querySelector('#cpf-state');
estadoSelecionado.addEventListener('change', () => {
    console.log(estadoSelecionado.value);
});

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

function calcularPrimeiroDigito(cpf){
    let soma = 0;

    for (let i = 0; i < 9; i++){
        soma += Number(cpf[i]) * (10 - i);
    }

    let resto = soma % 11;
    return resto < 2 ? 0 : 11 - resto;
}


function calcularSegundoDigito(cpf) {
    let soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(cpf[i]) * (11 - i);
    }

    let resto = soma % 11;

    return resto < 2 ? 0 : 11 - resto;
}

const botaoGerarCpf = document.querySelector('#generate-cpf');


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


function formatarCpf(cpf) {
    return cpf.slice(0, 3) + '.' +
           cpf.slice(3, 6) + '.' +
           cpf.slice(6, 9) + '-' +
           cpf.slice(9, 11);
}


const botaoCopiarCpf = document.querySelector('#copy-cpf');
const iconeOriginalCpf = botaoCopiarCpf.innerHTML;

botaoCopiarCpf.addEventListener('click', async () => {
    const resultadoCpf = document.querySelector('#cpf-result');
    const cpf = resultadoCpf.textContent.trim();

    if (!cpf) {
        return;
    }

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

        clearTimeout(botaoCopiarCpf.tempoRestauracao);

        botaoCopiarCpf.tempoRestauracao = setTimeout(() => {
            botaoCopiarCpf.innerHTML = iconeOriginalCpf;
            botaoCopiarCpf.dataset.tooltip = 'Copiar CPF';
            botaoCopiarCpf.setAttribute('aria-label', 'Copiar CPF');
        }, 2000);

    } catch (erro) {
        console.error('Erro ao copiar CPF:', erro);
    }
});

const botaoValidarCpf = document.querySelector('#validate-cpf-button');
const campoValidarCpf = document.querySelector('#validate-cpf-input');
const resultadoValidacaoCpf = document.querySelector('#validate-cpf-result');

botaoValidarCpf.addEventListener('click', () => {
    const cpfDigitado = campoValidarCpf.value.replace(/\D/g, '');


if (cpfDigitado.length === 0) {
    resultadoValidacaoCpf.textContent = '⚠ Digite um CPF!';

    resultadoValidacaoCpf.classList.remove('is-valid', 'is-invalid');
    resultadoValidacaoCpf.classList.add('is-empty');

    campoValidarCpf.focus();
    return;
}

if (cpfDigitado.length !== 11) {
    mostrarResultadoCpf(false);
    return;
}

if (/^(\d)\1{10}$/.test(cpfDigitado)) {
    mostrarResultadoCpf(false);
    return;
}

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



// CNPJ Generator and Formatter


/* ==========================================
   GERAR CNPJ — CORRIGIDO
========================================== */


/* ==========================================
   GERADOR DE CNPJ
========================================== */

(() => {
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

        function calcularDigito(numeros, pesos) {
            let soma = 0;

            for (let i = 0; i < pesos.length; i++) {
                soma += Number(numeros[i]) * pesos[i];
            }

            const resto = soma % 11;
            return resto < 2 ? 0 : 11 - resto;
        }

        function gerarCnpj() {
            const numeros = [];

            for (let i = 0; i < 8; i++) {
                numeros.push(Math.floor(Math.random() * 10));
            }

            // Matriz 0001.
            numeros.push(0, 0, 0, 1);

            const primeiroDigito = calcularDigito(
                numeros,
                [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            );

            numeros.push(primeiroDigito);

            const segundoDigito = calcularDigito(
                numeros,
                [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2]
            );

            numeros.push(segundoDigito);

            return numeros.join('');
        }

        function formatarCnpj(cnpj) {
            return cnpj.replace(
                /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
                '$1.$2.$3/$4-$5'
            );
        }

        function restaurarBotaoCopiar() {
            botaoCopiar.innerHTML = iconeOriginal;
            botaoCopiar.dataset.tooltip = 'Copiar CNPJ';
            botaoCopiar.setAttribute('aria-label', 'Copiar CNPJ');
        }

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

            botaoCopiar.tempoRestauracao = setTimeout(() => {
                restaurarBotaoCopiar();
            }, 2000);
        }

        async function copiarTexto(texto) {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(texto);
                return;
            }

            // Alternativa para ambientes locais sem HTTPS.
            const campo = document.createElement('textarea');

            campo.value = texto;
            campo.style.position = 'fixed';
            campo.style.left = '-9999px';

            document.body.appendChild(campo);
            campo.focus();
            campo.select();

            let copiado = false;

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
        botaoGerar.addEventListener('click', () => {
            const cnpj = gerarCnpj();

            resultado.textContent = checkboxPontuacao.checked
                ? formatarCnpj(cnpj)
                : cnpj;
        });

        // ATIVAR / DESATIVAR PONTUAÇÃO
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

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciarCnpj);
    } else {
        iniciarCnpj();
    }
})();




/* ==========================================
   VALIDADOR DE CNPJ
========================================== */

(() => {
    function iniciarValidadorCnpj() {
        const botao = document.getElementById('validate-cnpj-button');
        const campo = document.getElementById('validate-cnpj-input');
        const resultado = document.getElementById('validate-cnpj-result');

        if (!botao || !campo || !resultado) {
            console.error('Validador CNPJ: elementos não encontrados.');
            return;
        }

        function calcularDigito(numeros, pesos) {
            let soma = 0;

            for (let i = 0; i < pesos.length; i++) {
                soma += Number(numeros[i]) * pesos[i];
            }

            const resto = soma % 11;
            return resto < 2 ? 0 : 11 - resto;
        }

        function validarCnpj(cnpj) {
            if (!/^\d{14}$/.test(cnpj)) {
                return false;
            }

            if (/^(\d)\1{13}$/.test(cnpj)) {
                return false;
            }

            const numeros = cnpj.split('').map(Number);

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

        campo.addEventListener('keydown', (evento) => {
            if (evento.key === 'Enter') {
                evento.preventDefault();
                botao.click();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener(
            'DOMContentLoaded',
            iniciarValidadorCnpj
        );
    } else {
        iniciarValidadorCnpj();
    }
})();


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
