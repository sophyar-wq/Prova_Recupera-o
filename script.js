function cadastrar() {

  let nome = document.getElementById("nome").value.trim();
  let email = document.getElementById("email").value.trim();
  let telefone = document.getElementById("telefone").value.trim();
  let senha = document.getElementById("senha").value.trim();

  let mensagem = document.getElementById("mensagem");

  // Verificar campos vazios
  if (nome === "") {
    mensagem.innerText = "Nome é obrigatório";
    mensagem.style.color = "brown";
    return;
  }

  if (email === "") {
    mensagem.innerText = "Email é obrigatório";
    mensagem.style.color = "brown";
    return;
  }

  // Verificar email
  if (!email.includes("@")) {
    mensagem.innerText = "Email deve conter @";
    mensagem.style.color = "brown";
    return;
  }

  // Verificar telefone
  if (telefone === "") {
    mensagem.innerText = "Telefone é obrigatório";
    mensagem.style.color = "brown";
    return;
  }

  if (telefone.length != 8) {
    mensagem.innerText = "Telefone deve ter exatamente 8 caracteres";
    mensagem.style.color = "brown";
    return;
  }

  // Verificar senha
  if (senha === "") {
    mensagem.innerText = "Preencha todos os campos";
    mensagem.style.color = "brown";
    return;
  }

  // Mensagem de sucesso
  mensagem.innerText = "Formulário enviado com sucesso";
  mensagem.style.color = "orange";

  // Exibir usuários cadastrados
  let usuarios = document.getElementById("usuarios");

  let novoUsuario = document.createElement("div");

  novoUsuario.classList.add("usuario");

  novoUsuario.innerHTML = `
    <strong>Nome:</strong> ${nome} <br>
    <strong>Email:</strong> ${email} <br>
    <strong>Telefone:</strong> ${telefone}
  `;

  usuarios.appendChild(novoUsuario);

  // Limpar campos
  document.getElementById("nome").value = "";
  document.getElementById("email").value = "";
  document.getElementById("telefone").value = "";
  document.getElementById("senha").value = "";
}