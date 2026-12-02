// ===== 1) PROTEÇÃO DA PÁGINA =====
// Se a pessoa não fez login, manda de volta para a tela de login
if (sessionStorage.getItem("logado") !== "sim") window.location.href = "login.html";
// Botão Sair: apaga o login e volta para a tela de login
document.getElementById("btnSair").onclick = function () {
  sessionStorage.removeItem("logado");
  window.location.href = "login.html";
};

// ===== 2) ACESSIBILIDADE =====
var html = document.documentElement;                                  // a tag <html> da página
var tema = localStorage.getItem("tema") || "light";                   // tema salvo (claro por padrão)
var fonte = Number(localStorage.getItem("fonte")) || 100;             // tamanho da fonte em %
var contraste = localStorage.getItem("contraste") === "sim";          // alto contraste ligado?

// Aplica as escolhas na página e salva no navegador
function aplicar() {
  html.setAttribute("data-bs-theme", tema);                           // troca claro/escuro
  html.style.fontSize = fonte + "%";                                  // muda o tamanho do texto
  document.body.classList.toggle("alto-contraste", contraste);        // liga/desliga alto contraste
  document.getElementById("btnTema").textContent = tema === "dark" ? "☀️ Modo claro" : "🌙 Modo escuro"; // texto do botão
  localStorage.setItem("tema", tema);                                 // lembra o tema
  localStorage.setItem("fonte", fonte);                               // lembra a fonte
  localStorage.setItem("contraste", contraste ? "sim" : "nao");       // lembra o contraste
}
document.getElementById("btnTema").onclick = function () { tema = tema === "dark" ? "light" : "dark"; aplicar(); }; // alterna o tema
document.getElementById("btnMais").onclick = function () { if (fonte < 140) fonte += 10; aplicar(); };              // aumenta a fonte (máx. 140%)
document.getElementById("btnMenos").onclick = function () { if (fonte > 80) fonte -= 10; aplicar(); };             // diminui a fonte (mín. 80%)
document.getElementById("btnContraste").onclick = function () { contraste = !contraste; aplicar(); };               // alterna alto contraste
document.getElementById("btnReset").onclick = function () { tema = "light"; fonte = 100; contraste = false; aplicar(); }; // volta ao padrão
aplicar();                                                            // aplica as escolhas ao abrir a página

// ===== 3) CARTÕES COM PESQUISA E ABAS =====
var categoria = "Todos";                                              // aba escolhida no momento

// Desenha na tela os cartões que combinam com a aba e com a busca
function mostrar() {
  var termo = document.getElementById("busca").value.toLowerCase();   // texto digitado, em minúsculas
  var saida = "", total = 0;                                          // HTML dos cartões e contador
  for (var i = 0; i < conteudos.length; i++) {                        // passa por cada conceito de dados.js
    var c = conteudos[i];
    var texto = (c.t + " " + c.txt + " " + c.ex).toLowerCase();       // onde a busca vai procurar
    if ((categoria === "Todos" || c.cat === categoria) && texto.indexOf(termo) !== -1) { // combina com aba e busca?
      total++;
      saida += '<div class="col-md-6 col-lg-4"><div class="card cartao h-100"><div class="card-body">' +
        '<div class="d-flex justify-content-between"><span class="emoji" aria-hidden="true">' + c.ic + '</span><span class="etq ' + c.cat + '">' + c.cat + '</span></div>' +
        '<h3 class="h5 mt-2">' + c.t + '</h3><p>' + c.txt + '</p><p class="small fw-bold mb-0">' + c.ex + '</p></div></div></div>'; // monta um cartão
    }
  }
  document.getElementById("cartoes").innerHTML = saida;              // coloca os cartões na página
  document.getElementById("contagem").textContent = total ? total + " conceito(s) encontrado(s)" : "Nenhum resultado. Tente outro termo."; // mostra a contagem
}
document.getElementById("busca").addEventListener("input", mostrar); // atualiza a cada letra digitada

var botoes = document.querySelectorAll("#abas .nav-link");           // todos os botões de aba
for (var i = 0; i < botoes.length; i++) {
  botoes[i].addEventListener("click", function () {                  // quando clicar em uma aba...
    for (var j = 0; j < botoes.length; j++) botoes[j].classList.remove("active"); // ...desmarca todas
    this.classList.add("active");                                    // ...marca a clicada
    categoria = this.dataset.cat;                                    // ...guarda a categoria (data-cat)
    mostrar();                                                       // ...e redesenha os cartões
  });
}
mostrar();                                                           // mostra todos os cartões ao abrir

// ===== 4) FORMULÁRIO DE CONTATO =====
document.getElementById("formContato").addEventListener("submit", function (e) {
  e.preventDefault();                                                // não recarrega a página
  var nome = document.getElementById("nome").value.trim();           // lê o nome
  var email = document.getElementById("email").value.trim();         // lê o e-mail
  var msg = document.getElementById("msg").value.trim();             // lê a mensagem
  var retorno = document.getElementById("retorno");                  // local da resposta
  if (nome.length < 3 || email.indexOf("@") < 1 || msg.length < 10) { // confere os campos
    retorno.textContent = "Preencha nome (3+ letras), e-mail válido e mensagem (10+ caracteres).";
    retorno.className = "text-danger";                               // vermelho = erro
    return;
  }
  retorno.textContent = "Obrigado, " + nome + "! Mensagem recebida.";
  retorno.className = "text-success";                                // verde = sucesso
  e.target.reset();                                                  // limpa o formulário
});
