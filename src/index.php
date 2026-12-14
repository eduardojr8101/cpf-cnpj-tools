
<?php
$nome = "CPF CNPJ Tools";
?>

<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php echo $nome; ?></title>
    <script>
        if (localStorage.getItem('theme') === 'light') {
            document.documentElement.classList.add('light-theme');
        }
    </script>
   <link rel="stylesheet" href="css/style.css?v=18">
</head>
<body>

    <header class="site-header">
        <div class="header-content">
            <div class="brand">
                    <span class="brand-icon" aria-hidden="true">
                        <svg xmlns="http://www.w3.org/2000/svg"
                            width="38"
                            height="38"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
                            <path d="m9 12 2 2 4-4"/>
                        </svg>
                    </span>
                <span class="brand-name">
                    CPF CNPJ <strong>Tools</strong>
                </span>
            </div>

            <button class="theme-toggle" type="button" aria-label="Alternar tema">
                <svg class="moon-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z"/>
                </svg>

                <svg class="sun-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="4"/>
                    <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>
                </svg>
            </button>
        </div>
    </header>

    <main>
        <section class="hero">
            <h1>
                Gerador e Validador de
                <span>CPF e CNPJ</span>
            </h1>

            <p>
                Gere números válidos ou valide documentos
                de forma rápida, segura e gratuita.
            </p>
        </section>

        <section class="tools-section">
            <article class="tool-card">
                <div class="tool-card-header">
                    <div class="tool-card-icon">
                       <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="42"
                            height="42"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            stroke-width="1.8"
                            stroke-linecap="round"
                            stroke-linejoin="round"
                            aria-hidden="true"
                        >
                            <ellipse cx="12" cy="7.5" rx="3.5" ry="4.2"/>
                            <path d="M4.5 21v-2.2a7.5 7.5 0 0 1 15 0V21"/>
                        </svg>
                    </div>

                    <div class="tool-card-info">
                        <h2>Gerar CPF</h2>
                        <p>Gere um CPF válido por estado (UF).</p>
                    </div> 
                </div>
                <div  class="tool-card-options">
                    <label for="cpf-state">Estado (UF):</label>
                    <select id="cpf-state" name="cpf-state">
                        <option value="AC">Acre</option>
                        <option value="AL">Alagoas</option>
                        <option value="AP">Amapá</option>
                        <option value="AM">Amazonas</option>
                        <option value="BA">Bahia</option>
                        <option value="CE">Ceará</option>
                        <option value="DF">Distrito Federal</option>
                        <option value="ES">Espírito Santo</option>
                        <option value="GO">Goiás</option>
                        <option value="MA">Maranhão</option>
                        <option value="MT">Mato Grosso</option>
                        <option value="MS">Mato Grosso do Sul</option>
                        <option value="MG">Minas Gerais</option>
                        <option value="PA">Pará</option>
                        <option value="PB">Paraíba</option>
                        <option value="PR">Paraná</option>
                        <option value="PE">Pernambuco</option>
                        <option value="PI">Piauí</option>
                        <option value="RJ">Rio de Janeiro</option>
                        <option value="RN">Rio Grande do Norte</option>
                        <option value="RS">Rio Grande do Sul</option>
                        <option value="RO">Rondônia</option>
                        <option value="RR">Roraima</option>
                        <option value="SC">Santa Catarina</option>
                        <option value="SP">São Paulo</option>
                        <option value="SE">Sergipe</option>
                        <option value="TO">Tocantins</option>
                    </select>
                    <div class="cpf-format-option">
                        <label class="checkbox-label" for="cpf-format">
                            <input type="checkbox" id="cpf-format" checked>
                            <span>Gerar com pontuação</span>
                        </label>

                        <span
                            class="format-info"
                            data-tooltip="Exibe o CPF no formato XXX.XXX.XXX-XX"
                            aria-label="Formato do CPF: XXX.XXX.XXX-XX"
                            role="img"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="23"
                                height="23"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 11v6"/>
                                <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none"/>
                            </svg>
                        </span>
                    </div>                   
                </div>
                <div class="tool-card-result">
                    <svg
                        class="result-icon"
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M3 16v-3a9 9 0 0 1 18 0v2"/>
                        <path d="M6 18v-5a6 6 0 0 1 12 0v1"/>
                        <path d="M9 20v-7a3 3 0 0 1 6 0v1"/>
                        <path d="M12 13v3c0 2 1.5 3.5 3 4.5"/>
                        <path d="M15 16c1 1.5 2 2.3 3.5 3"/>
                        <path d="M18 15c.8.7 1.6 1.1 2.5 1.4"/>
                    </svg>
                    <output id="cpf-result" class="result-number" data-placeholder="Ex.: 529.982.247-25"></output>
                    <button
                    type="button"
                    class="copy-button"
                    id="copy-cpf"
                    aria-label="Copiar CPF"
                    data-tooltip="Copiar CPF"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.8"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <rect x="8" y="8" width="13" height="13" rx="2"/>
                        <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>
                    </svg>
                </button>
                </div>
                <button type="button" class="generate-button" id="generate-cpf">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="1.6"
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"/>
                        <path d="m3 7 9 5 9-5"/>
                        <path d="M12 12v10"/>

                        <circle cx="12" cy="7" r="0.8" fill="currentColor" stroke="none"/>

                        <circle cx="7" cy="12" r="0.7" fill="currentColor" stroke="none"/>
                        <circle cx="9" cy="17" r="0.7" fill="currentColor" stroke="none"/>

                        <circle cx="17" cy="12" r="0.7" fill="currentColor" stroke="none"/>
                        <circle cx="15" cy="17" r="0.7" fill="currentColor" stroke="none"/>
                    </svg>

                    <span>Gerar CPF</span>
                </button>
                                    
               
            </article>

             <article class="tool-card validate-card">
                    <div class="tool-card-header">
                        <div class="tool-card-icon">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="42"
                                height="42"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
                                <path d="m9 12 2 2 4-4"/>
                            </svg>
                        </div>

                        <div class="tool-card-info">
                            <h2>Validar CPF</h2>
                            <p>Verifique se um CPF é válido.</p>
                        </div>
                    </div>

                    <div class="validate-form">
                        <div class="validate-input-wrapper">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="8" r="4"/>
                                <path d="M4 21v-2a8 8 0 0 1 16 0v2"/>
                            </svg>

                            <input
                                type="text"
                                id="validate-cpf-input"
                                placeholder="Ex.: 529.874.360-21"
                                maxlength="14"
                                inputmode="numeric"
                                autocomplete="off"
                                aria-label="Digite o CPF para validar"
                            >
                        </div>

                        <button
                            type="button"
                            class="generate-button validate-button"
                            id="validate-cpf-button"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                stroke-width="1.8"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                                aria-hidden="true"
                            >
                                <circle cx="12" cy="12" r="9"/>
                                <path d="m8 12 3 3 5-6"/>
                            </svg>

                            <span>Validar CPF</span>
                        </button>
                    </div>

                    <p id="validate-cpf-result" aria-live="polite"></p>
                </article>

                <article class="tool-card generate-cnpj-card">
                    <div class="tool-card-header">
                        <div class="tool-card-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round"
                                aria-hidden="true">
                                <rect x="4" y="3" width="16" height="18" rx="2"/>
                                <path d="M9 21v-4h6v4"/>
                                <path d="M8 7h2m4 0h2M8 11h2m4 0h2"/>
                            </svg>
                        </div>
                        <div class="tool-card-info">
                            <h2>Gerar CNPJ</h2>
                            <p>Gere um CNPJ válido para testes.</p>
                        </div>
                    </div>

                    <div class="tool-card-options">
                        <div class="cpf-format-option">
                            <label class="checkbox-label" for="cnpj-format">
                                <input type="checkbox" id="cnpj-format" checked>
                                <span>Gerar com pontuação</span>
                            </label>
                            <span class="format-info"
                                data-tooltip="Formato: 00.000.000/0001-00"
                                aria-label="Formato do CNPJ: 00.000.000/0001-00">
                                <svg viewBox="0 0 24 24" fill="none"
                                    stroke="currentColor" stroke-width="1.8"
                                    stroke-linecap="round" stroke-linejoin="round"
                                    aria-hidden="true">
                                    <circle cx="12" cy="12" r="10"/>
                                    <path d="M12 11v6"/>
                                    <circle cx="12" cy="7.5" r="1"
                                            fill="currentColor" stroke="none"/>
                                </svg>
                            </span>
                        </div>
                    </div>

                    <div class="tool-card-result">
                        <svg class="result-icon" viewBox="0 0 24 24"
                            fill="none" stroke="currentColor" stroke-width="2"
                            stroke-linecap="round" stroke-linejoin="round"
                            aria-hidden="true">
                            <rect x="4" y="3" width="16" height="18" rx="2"/>
                            <path d="M8 8h2m4 0h2M8 12h2m4 0h2"/>
                        </svg>

                        <output id="cnpj-result" class="result-number"></output>

                        <button type="button" class="copy-button"
                                id="copy-cnpj" aria-label="Copiar CNPJ"
                                title="Copiar CNPJ">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="1.8"
                                stroke-linecap="round" stroke-linejoin="round"
                                aria-hidden="true">
                                <rect x="8" y="8" width="13" height="13" rx="2"/>
                                <path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>
                            </svg>
                        </button>
                    </div>

                    <button type="button" class="generate-button" id="generate-cnpj">
                        <svg viewBox="0 0 24 24" fill="none"
                            stroke="currentColor" stroke-width="1.6"
                            stroke-linecap="round" stroke-linejoin="round"
                            aria-hidden="true">
                            <path d="M12 2 21 7v10l-9 5-9-5V7l9-5Z"/>
                            <path d="m3 7 9 5 9-5"/>
                            <path d="M12 12v10"/>
                        </svg>
                        <span>Gerar CNPJ</span>
                    </button>
                </article>


                <article class="tool-card validate-card validate-cnpj-card">
                    <div class="tool-card-header">
                        <div class="tool-card-icon">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                width="42" height="42" viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                stroke-width="1.8" stroke-linecap="round"
                                stroke-linejoin="round" aria-hidden="true">
                                <rect x="4" y="3" width="16" height="18" rx="2"/>
                                <path d="M8 8h2m4 0h2M8 12h2m4 0h2"/>
                                <path d="m9 17 2 2 4-4"/>
                            </svg>
                        </div>

                        <div class="tool-card-info">
                            <h2>Validar CNPJ</h2>
                            <p>Verifique se um CNPJ é válido.</p>
                        </div>
                    </div>

                    <div class="validate-form">
                        <div class="validate-input-wrapper">
                            <svg xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                stroke-width="1.8" stroke-linecap="round"
                                stroke-linejoin="round" aria-hidden="true">
                                <rect x="4" y="3" width="16" height="18" rx="2"/>
                                <path d="M8 8h2m4 0h2M8 12h2m4 0h2"/>
                            </svg>

                            <input
                                type="text"
                                id="validate-cnpj-input"
                                placeholder="Ex.: 11.222.333/0001-81"
                                maxlength="18"
                                inputmode="numeric"
                                autocomplete="off"
                                aria-label="Digite o CNPJ para validar"
                            >
                        </div>

                        <button
                            type="button"
                            class="generate-button validate-button"
                            id="validate-cnpj-button"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none" stroke="currentColor"
                                stroke-width="1.8" stroke-linecap="round"
                                stroke-linejoin="round" aria-hidden="true">
                                <circle cx="12" cy="12" r="9"/>
                                <path d="m8 12 3 3 5-6"/>
                            </svg>

                            <span>Validar CNPJ</span>
                        </button>
                    </div>

                    <p id="validate-cnpj-result" aria-live="polite"></p>
                </article>


        </section>

        <section class="features-section" aria-label="Vantagens da ferramenta">
                    <div class="feature-item">
                        <div class="feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z"/>
                            </svg>
                        </div>
                        <div class="feature-info">
                            <h3>Rápido</h3>
                            <p>Geração e validação em segundos.</p>
                        </div>
                    </div>

                    <div class="feature-item">
                        <div class="feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/>
                                <path d="m9 12 2 2 4-4"/>
                            </svg>
                        </div>
                        <div class="feature-info">
                            <h3>Confiável</h3>
                            <p>Números com dígitos verificadores corretos.</p>
                        </div>
                    </div>

                    <div class="feature-item">
                        <div class="feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
                                <circle cx="12" cy="10" r="2.5"/>
                            </svg>
                        </div>
                        <div class="feature-info">
                            <h3>Por Estado (CPF)</h3>
                            <p>Gere CPF de acordo com a região (UF) desejada.</p>
                        </div>
                    </div>

                    <div class="feature-item">
                        <div class="feature-icon">
                            <svg viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" stroke-width="2"
                                stroke-linecap="round" stroke-linejoin="round">
                                <rect x="3" y="9" width="18" height="12" rx="2"/>
                                <path d="M12 9v12M3 13h18"/>
                                <path d="M12 9H7a3 3 0 1 1 3-3c0 2 2 3 2 3Z"/>
                                <path d="M12 9h5a3 3 0 1 0-3-3c0 2-2 3-2 3Z"/>
                            </svg>
                        </div>
                        <div class="feature-info">
                            <h3>Gratuito</h3>
                            <p>Use quantas vezes quiser, sem cadastro.</p>
                        </div>
                    </div>
                </section>

    </main>
 <script src="js/app.js?v=11"></script>
</body>
</html>
