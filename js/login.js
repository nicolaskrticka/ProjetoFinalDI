// ===== Login, cadastro e "esqueci a senha" (simulados no navegador, sem servidor) =====

// Aplica o tema (claro/escuro) que o usuário escolheu antes
document.documentElement.setAttribute("data-bs-theme", localStorage.getItem("tema") || "light");

// Lê a lista de usuários salva no navegador (objeto: { nome: { senha, email } })
function lerUsuarios() {
  return JSON.parse(localStorage.getItem("usuarios") || "{}");
}
// Salva a lista de usuários no navegador
function salvarUsuarios(u) {
  localStorage.setItem("usuarios", JSON.stringify(u));
}
// Cria o usuário de teste se ele ainda não existir
var usuarios = lerUsuarios();
if (!usuarios.aluno) {
  usuarios.aluno = { senha: "redes123", email: "aluno@netbasico.com" };
  salvarUsuarios(usuarios);
}

// Mostra uma mensagem no topo do formulário (ok = verde, erro = vermelho)
var aviso = document.getElementById("aviso");
function mensagem(texto, ok) {
  aviso.textContent = texto;
  aviso.className = ok ? "fw-semibold text-success" : "fw-semibold text-danger";
}
// Volta para a aba "Entrar"
function irParaEntrar() {
  new bootstrap.Tab(document.querySelector('[data-bs-target="#entrar"]')).show();
}
// Lê um campo de texto e tira espaços das pontas
function valor(id) {
  return document.getElementById(id).value.trim();
}

// --- ENTRAR ---
document.getElementById("entrar").addEventListener("submit", function (e) {
  e.preventDefault();                                     // não recarrega a página
  var usuarios = lerUsuarios();
  var user = valor("eUser");
  var senha = document.getElementById("eSenha").value;
  if (!user || !senha) { mensagem("Preencha usuário e senha.", false); return; }
  if (usuarios[user] && usuarios[user].senha === senha) {
    sessionStorage.setItem("logado", "sim");              // marca que o usuário entrou
    window.location.href = "index.html";                  // abre o site
  } else {
    mensagem("Usuário ou senha incorretos.", false);
  }
});

// --- CADASTRAR ---
document.getElementById("cadastrar").addEventListener("submit", function (e) {
  e.preventDefault();
  var usuarios = lerUsuarios();
  var user = valor("cUser"), email = valor("cEmail");
  var senha = document.getElementById("cSenha").value;
  var senha2 = document.getElementById("cSenha2").value;
  if (user.length < 3) { mensagem("O usuário precisa ter 3 letras ou mais.", false); return; }
  if (email.indexOf("@") < 1) { mensagem("Digite um e-mail válido.", false); return; }
  if (senha.length < 6) { mensagem("A senha precisa ter 6 caracteres ou mais.", false); return; }
  if (senha !== senha2) { mensagem("As senhas não são iguais.", false); return; }
  if (usuarios[user]) { mensagem("Esse usuário já existe.", false); return; }
  usuarios[user] = { senha: senha, email: email };        // guarda o novo usuário
  salvarUsuarios(usuarios);
  e.target.reset();                                       // limpa o formulário
  irParaEntrar();
  mensagem("Conta criada! Agora é só entrar.", true);
});

// --- ESQUECI A SENHA ---
document.getElementById("esqueci").addEventListener("submit", function (e) {
  e.preventDefault();
  var usuarios = lerUsuarios();
  var user = valor("fUser"), email = valor("fEmail");
  var nova = document.getElementById("fSenha").value;
  if (!usuarios[user] || usuarios[user].email !== email) { mensagem("Usuário ou e-mail não conferem.", false); return; }
  if (nova.length < 6) { mensagem("A nova senha precisa ter 6 caracteres ou mais.", false); return; }
  usuarios[user].senha = nova;                            // troca a senha
  salvarUsuarios(usuarios);
  e.target.reset();
  irParaEntrar();
  mensagem("Senha alterada! Entre com a nova senha.", true);
});

// --- BOTÕES "VER" (mostrar/ocultar senha) ---
document.querySelectorAll(".ver").forEach(function (botao) {
  botao.addEventListener("click", function () {
    var campo = document.getElementById(botao.dataset.alvo);   // campo indicado em data-alvo
    campo.type = campo.type === "password" ? "text" : "password";
  });
});

// Limpa a mensagem ao trocar de aba
document.querySelectorAll('[data-bs-toggle="pill"]').forEach(function (b) {
  b.addEventListener("click", function () { aviso.textContent = ""; });
});
