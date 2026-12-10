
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
