/* ========================= */
/* script.js */
/* ========================= */

const grupos = [

  {
    grupo: "Grupo 1",
    integrantes: [
	"Evilee Costa"
    ],
    link: "./g6/feliz-dia.html"
  },

  {
    grupo: "Grupo 2",
    integrantes: [
      "Grazyelle Evelyn da Silva Ribeiro"
    ],
    link: "./g2/diadasmães.html"
  },

  {
    grupo: "Grupo 3",
    integrantes: [
      "Roberta Lorrane"
    ],
    link: "./g3/teste.html"
  },

  {
    grupo: "Grupo 4",
    integrantes: [
      "Mateus Marques",
      "Gustavo Henrique"
    ],
    link: "./g4/diadasmaes.html"
  },

  {
    grupo: "Grupo 5",
    integrantes: [
      "Emilly Maria"
    ],
    link: "./g5/diadasmaes.html"
  },

  {
    grupo: "Grupo 6",
    integrantes: [      
      "José Vitor",
      "Maria Gabriele de Sousa",
      "Izadora Ribeiro"	  
    ],
    link: "./g1/quiz.html"
  },

  {
    grupo: "Grupo 7",
    integrantes: [
      "Maria Eduarda Viveiros"
    ],
    link: "./g7/dia.html"
  },

  {
    grupo: "Grupo 8",
    integrantes: [
      "Pyetro",
      "Luís Otávio"
    ],
    link: "./g8/index.html"
  },

  {
    grupo: "Grupo 9",
    integrantes: [
      "Maria Gabrielly",
      "Ana Clara"
    ],
    link: "./g9/mamis.html"
  },

  {
    grupo: "Grupo 10",
    integrantes: [
      "Adão Oliveira",
      "Antônio José"
    ],
    link: "./g10/DiaDasMaes.html"
  },

  {
    grupo: "Grupo 11",
    integrantes: [
      "Ana Luiza"
    ],
    link: "./g11/index.html"
  },

  {
    grupo: "Grupo 12",
    integrantes: [
      "Marilia Silva"
    ],
    link: "./g12/maes.html"
  }





];

const container = document.getElementById("groupsGrid");

grupos.forEach((item) => {

  const integrantesHTML = item.integrantes
    .map(nome => `<span class="member">${nome}</span>`)
    .join("");

  container.innerHTML += `

    <div class="group-card">

      <span class="group-number">
        ${item.grupo}
      </span>

      <h3>
        ${item.grupo}
      </h3>

      <div class="members">
        ${integrantesHTML}
      </div>

      <a
        href="${item.link}"
        target="_blank"
        class="open-project"
      >
        <i class="fa-solid fa-arrow-up-right-from-square"></i>
        Abrir Projeto
      </a>

    </div>

  `;

});