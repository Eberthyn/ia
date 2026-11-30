/* <curso-revelar titulo="O que faltou?"> …conteúdo… </curso-revelar>
   Barra escura com seta que mostra/esconde a resposta logo abaixo
   (usada dentro dos cenários: "O que faltou?", "O que o exemplo mostra?").
   "icone" (nome de ícone Bootstrap) põe um ícone antes do título e deixa a barra
   no formato de caso clínico: <curso-revelar icone="clipboard2-pulse" titulo="Paciente de 6 anos…">. */
(function () {
  const { Componente, definir, esc, icone, novoId, criar } = window.Curso;

  definir('curso-revelar', class extends Componente {
    montar() {
      const painel = novoId('revelar');
      const nomeIcone = this.attr('icone', '');
      const bloco = criar('div', `revelar ${nomeIcone ? 'revelar--caso' : ''}`);
      bloco.innerHTML = `
        <button class="revelar__botao collapsed" type="button" data-bs-toggle="collapse"
          data-bs-target="#${painel}" aria-expanded="false" aria-controls="${painel}">
          ${nomeIcone ? `<span class="revelar__icone">${icone(nomeIcone)}</span>` : ''}
          <span class="revelar__texto">${esc(this.attr('titulo', 'Saiba mais'))}</span>${icone('chevron-down')}
        </button>`;
      const corpo = criar('div', 'collapse', [criar('div', 'revelar__corpo', [...this.childNodes])]);
      corpo.id = painel;
      bloco.append(corpo);
      this.replaceChildren(bloco);
    }
  });
})();
