import { Usuario } from './classes.js';

const API_URL = 'https://crudcrud.com/api/e1997e0cf4c34ed4a5ecdbf7e3064b03/usuarios';

// Função para adicionar o usuário visualmente na tela
function adicionarUsuarioNaTela(usuario) {
  const li = document.createElement('li');
  li.textContent = `${usuario.nome} - ${usuario.email}`;

  const botaoRemover = document.createElement('button');
  botaoRemover.textContent = '❌';
  botaoRemover.style.marginLeft = '10px';

  botaoRemover.addEventListener('click', () => {
    const confirmar = confirm(`Deseja realmente excluir o usuário ${usuario.nome}?`);
    if (!confirmar) return;

    fetch(`${API_URL}/${usuario._id}`, {
      method: 'DELETE',
    })
      .then(() => li.remove())
      .catch(() => alert('Erro ao excluir usuário'));
  });

  li.appendChild(botaoRemover);
  document.getElementById('listaUsuarios').appendChild(li);
}

// Função para carregar todos os usuários da API
function carregarUsuarios() {
  fetch(API_URL)
    .then(response => {
      if (!response.ok) throw new Error('Erro ao buscar usuários');
      return response.json();
    })
    .then(usuarios => {
      document.getElementById('listaUsuarios').innerHTML = '';
      usuarios.forEach(usuarioObj => {
        const usuario = new Usuario(usuarioObj.nome, usuarioObj.email, usuarioObj._id);
        adicionarUsuarioNaTela(usuario);
      });
    })
    .catch(() => alert('Erro ao carregar usuários'));
}

// Evento de clique no botão cadastrar
document.getElementById('cadastrar').addEventListener('click', () => {
  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    alert('Preencha os dois campos!');
    return;
  }

  const novoUsuario = new Usuario(nome, email);

  fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ nome: novoUsuario.nome, email: novoUsuario.email })
  })
    .then(response => {
      if (!response.ok) throw new Error('Erro ao cadastrar');
      return response.json();
    })
    .then(dados => {
      const usuarioCriado = new Usuario(dados.nome, dados.email, dados._id);
      adicionarUsuarioNaTela(usuarioCriado);
      document.getElementById('nome').value = '';
      document.getElementById('email').value = '';
    })
    .catch(() => alert('Erro ao cadastrar usuário'));
});

// Carregar usuários automaticamente ao abrir a página
window.addEventListener('DOMContentLoaded', carregarUsuarios);
