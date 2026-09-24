let meusLivros = [];

// 1. Buscamos o formulário no HTML pelo ID dele
const formulario = document.getElementById('form-livro');

// 2. Colocamos o "ouvinte" para prestar atenção quando o formulário for enviado (submit)
formulario.addEventListener('submit', function(evento) {
    
    // 3. Isso impede a página de recarregar sozinha!
    evento.preventDefault(); 

    console.log("O botão foi clicado e a página não recarregou!");
    
    // O seu desafio vai entrar aqui!
    const titulo = document.getElementById('nome-livro').value;
    const autor = document.getElementById('autor').value;
    const genero = document.getElementById('genero').value;
    const status = document.getElementById('status').value;
    const novoLivro ={
        titulo: titulo, 
        autor: autor,
        genero: genero,
        status: status
    };
    meusLivros.push(novoLivro);
    console.log(meusLivros);
    
    const cartao = `
        <div class = "livro"> 
            <h3>${titulo}</h3>
            <p><strong>Autor:</strong> ${autor}</p>
            <p><strong>Gênero:</strong> ${genero}</p>
            <p><strong>Status:</strong> ${status}</p>
        </div>
        `;
    const estante = document.getElementById('area-estante');

    estante.innerHTML += cartao;
    formulario.reset();

});