document.getElementById("buscar").addEventListener("click", () => {
  const nome = document.getElementById("filme").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");

  if (!nome) {
    resultado.innerHTML = "Digite o nome do filme ";
    return;
  }

  resultado.innerHTML = "Buscando...";

  fetch("https://ghibliapi.vercel.app/films")
    .then(res => res.json())
    .then(data => {
      const filme = data.find(f => f.title.toLowerCase() === nome);

      if (!filme) {
        resultado.innerHTML = "<p class='erro'>Filme não encontrado.</p>";
        return;
      }

      resultado.innerHTML = `
        <div>
          <img src="${filme.image}" alt="${filme.title}">
          <h3>${filme.title}</h3>
          <p><strong>Diretor:</strong> ${filme.director}</p>
          <p><strong>Ano de Lançamento:</strong> ${filme.release_date}</p>
          <p><strong>Descrição:</strong><br>${filme.description}</p>
        </div>
      `;
    })
    .catch(error => {
      resultado.innerHTML = 'Erro: ' + error.message;
    });
});
