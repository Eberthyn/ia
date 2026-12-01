/* =====================================================================
   CONFIGURAÇÃO DO CURSO
   Único arquivo que descreve a estrutura: título, módulos, aulas e links.
   Menu lateral, trilha (breadcrumb), botões Voltar/Avançar e cards da
   home são gerados a partir daqui.

   - "arquivo" é o caminho a partir da raiz do curso.
   - Página sem "arquivo" aparece no menu como texto (ainda não publicada).
   ===================================================================== */
window.CURSO_CONFIG = {
  // Banner: "Introdução à / INTELIGÊNCIA ARTIFICIAL / aplicada à saúde"
  titulo: {
    chamada: "Introdução à",
    destaque: ["Inteligência Artificial"],
    complemento: "aplicada à saúde",
  },

  home: "index.html",
  rotuloHome: "Apresentação do curso", // texto do botão "Voltar" na introdução do módulo 1

  // Links extras: ficam no banner da home e no fim do menu lateral.
  extras: [
    {
      rotulo: "Referências",
      icone: "file-earmark-text-fill",
      arquivo: "referencias.html",
    },
    { rotulo: "Créditos", icone: "list-ul", arquivo: "creditos.html" },
    { rotulo: "Glossário", icone: "book-half", arquivo: "glossario.html" },
  ],

  // emBreve: true mostra a etiqueta "Em breve" no card do módulo na home.
  modulos: [
    {
      numero: 1,
      titulo: "Introdução, Histórico da IA e Grandes Modelos de Linguagem",
      introducao: { arquivo: "modulo1/introducao.html" },
      aulas: [
        {
          titulo: "Vivendo a era da Inteligência Artificial",
          arquivo: "modulo1/aula1.html",
        },
        { titulo: "Categorias de IA", arquivo: "modulo1/aula2.html" },
        {
          titulo: "LLMs e os principais chatbots",
          arquivo: "modulo1/aula3.html",
        },
        { titulo: "Chatbots", arquivo: "modulo1/aula4.html" },
      ],
      resumo: { arquivo: "modulo1/resumo.html" },
    },
    {
      numero: 2,
      titulo: "Engenharia de Prompt e Aplicações Práticas em Saúde",
      introducao: { arquivo: "modulo2/introducao.html" },
      aulas: [
        {
          titulo: "Funcionamento dos LLMs e Engenharia de Prompt Básica",
          arquivo: "modulo2/aula1.html",
        },
        {
          titulo: "Engenharia de prompt avançada",
          arquivo: "modulo2/aula2.html",
        },
        {
          titulo: "Aplicações práticas da IA na rotina em saúde",
          arquivo: "modulo2/aula3.html",
        },
      ],
      resumo: { arquivo: "modulo2/resumo.html" },
    },
    {
      numero: 3,
      titulo: "Riscos, considerações éticas e legislação",
      introducao: { arquivo: "modulo3/introducao.html" },
      aulas: [
        {
          titulo: "Validação humana: o profissional como responsável final",
          arquivo: "modulo3/aula1.html",
        },
        {
          titulo: "Riscos, privacidade e marco regulatório brasileiro",
          arquivo: "modulo3/aula2.html",
        },
        {
          titulo:
            "Limitações da IA Generativa e situações de dano na prática clínica e na pesquisa",
          arquivo: "modulo3/aula3.html",
        },
      ],
      resumo: { arquivo: "modulo3/resumo.html" },
    },
    {
      numero: 4,
      titulo: "O uso da IA pelo paciente: como lidar na prática clínica",
      introducao: { arquivo: "modulo4/introducao.html" },
      aulas: [
        {
          titulo: "O paciente com a chegada da IA",
          arquivo: "modulo4/aula1.html",
        },
        {
          titulo: "Como conduzir a consulta na era da IA",
          arquivo: "modulo4/aula2.html",
        },
        {
          titulo: "Como orientar o paciente para um uso seguro da IA",
          arquivo: "modulo4/aula3.html",
        },
      ],
      resumo: { arquivo: "modulo4/resumo.html" },
    },
  ],

  // Página final do curso (depois do resumo do último módulo).
  encerramento: { arquivo: "encerramento.html" },
};
