function entrar() {
  const nome = prompt("Digite seu nome:");
  const texto = (nome && nome.trim() !== "") ? `Bem-vindo, ${nome}!` : "Bem-vindo, visitante!";
  document.getElementById("mensagem").textContent = texto;
}
