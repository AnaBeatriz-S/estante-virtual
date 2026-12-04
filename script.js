let meusLivros = [];

const formulario = document.getElementById('form-livro');

formulario.addEventListener('submit', function(evento) {
    
    evento.preventDefault(); 

    console.log("O botão foi clicado e a página não recarregou!");
    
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
