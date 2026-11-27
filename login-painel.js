document.addEventListener('DOMContentLoaded', () => {
    const SENHA_CORRETA = '803421803421'; // coloque a senha da direção aqui

    const overlayLogin = document.getElementById('overlay-login');
    const conteudoPainel = document.getElementById('conteudo-painel');
    const inputSenha = document.getElementById('senha-painel');
    const btnEntrar = document.getElementById('btn-entrar-painel');
    const erroLogin = document.getElementById('erro-login');

    // por segurança, limpa qualquer login antigo salvo pela versão anterior
    sessionStorage.removeItem('painel-autenticado');

    btnEntrar.addEventListener('click', tentarEntrar);
    inputSenha.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') tentarEntrar();
    });

    function tentarEntrar() {
        if (inputSenha.value === SENHA_CORRETA) {
            overlayLogin.style.display = 'none';
            conteudoPainel.style.display = 'block';
        } else {
            erroLogin.style.display = 'block';
            inputSenha.value = '';
        }
    }
});

// se o navegador restaurar a página pelo botão "voltar" (cache), recarrega
// para que a senha seja pedida de novo
window.addEventListener('pageshow', (e) => {
    if (e.persisted) {
        window.location.reload();
    }
});