// Aguarda a página carregar
window.addEventListener("load", () => {
  console.log("Página carregada com sucesso!");
});

// Botão "Adicionar ao Carrinho"
const addBtn = document.createElement("button");
addBtn.textContent = "Adicionar ao Carrinho";
document.body.appendChild(addBtn);

addBtn.addEventListener("click", () => {
  alert("Produto adicionado ao carrinho!");
});

// Botão "Ver Detalhes"
const detalhesBtn = document.createElement("button");
detalhesBtn.textContent = "Ver Detalhes";
document.body.appendChild(detalhesBtn);

const detalhes = document.createElement("p");
detalhes.textContent = "🍞 Este produto é feito com ingredientes frescos e selecionados.";
detalhes.style.display = "none";
document.body.appendChild(detalhes);

detalhesBtn.addEventListener("click", () => {
  detalhes.style.display = detalhes.style.display === "none" ? "block" : "none";
});

// Contador de Quantidade
let quantidade = 1;
const menosBtn = document.createElement("button");
menosBtn.textContent = "−";
const maisBtn = document.createElement("button");
maisBtn.textContent = "+";
const qtdSpan = document.createElement("span");
qtdSpan.textContent = quantidade;

document.body.append(menosBtn, qtdSpan, maisBtn);

menosBtn.addEventListener("click", () => {
  if (quantidade > 1) quantidade--;
  qtdSpan.textContent = quantidade;
});

maisBtn.addEventListener("click", () => {
  quantidade++;
  qtdSpan.textContent = quantidade;
});

// Botão "Limpar Carrinho"
const limparBtn = document.createElement("button");
limparBtn.textContent = "Limpar Carrinho";
document.body.appendChild(limparBtn);

limparBtn.addEventListener("click", () => {
  if (confirm("Deseja realmente limpar o carrinho?")) {
    alert("Carrinho limpo!");
    quantidade = 1;
    qtdSpan.textContent = quantidade;
  }
});


const imagens = document.querySelectorAll("table img");
imagens.forEach(img => {
  const original = img.src;
  img.addEventListener("mouseover", () => {
    img.style.border = "3px solid green";
    img.style.transform = "scale(1.1)";
  });
  img.addEventListener("mouseout", () => {
    img.style.border = "none";
    img.style.transform = "scale(1)";
  });
});

const form = document.createElement("form");
form.innerHTML = `
  <h2>Cadastro</h2>
  <label>Email: <input type="email" id="email"></label><br>
  <small id="emailErro" style="color:red;display:none;">Email inválido</small><br>
  <label>Senha: <input type="password" id="senha"></label>
  <small id="forcaSenha"></small><br>
  <button type="submit">Enviar</button>
`;
document.body.appendChild(form);

const email = document.getElementById("email");
const emailErro = document.getElementById("emailErro");
const senha = document.getElementById("senha");
const forcaSenha = document.getElementById("forcaSenha");

email.addEventListener("input", () => {
  const regex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  emailErro.style.display = regex.test(email.value) ? "none" : "block";
});

senha.addEventListener("input", () => {
  if (senha.value.length < 4) {
    forcaSenha.textContent = "Fraca";
    forcaSenha.style.color = "red";
  } else if (senha.value.length < 8) {
    forcaSenha.textContent = "Média";
    forcaSenha.style.color = "orange";
  } else {
    forcaSenha.textContent = "Forte";
    forcaSenha.style.color = "green";
  }
});

form.addEventListener("submit", (e) => {
  if (emailErro.style.display === "block" || senha.value.length < 4) {
    e.preventDefault();
    alert("Verifique os dados antes de enviar.");
  }
});

// Campo de busca
const busca = document.createElement("input");
busca.placeholder = "Buscar produto...";
document.body.appendChild(busca);

const produtos = document.querySelectorAll("ul li");

busca.addEventListener("keyup", () => {
  const filtro = busca.value.toLowerCase();
  produtos.forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(filtro) ? "block" : "none";
  });
});

// Atalho de teclado: Ctrl+Enter
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.key === "Enter") {
    alert("Produto adicionado ao carrinho via atalho!");
  }
});