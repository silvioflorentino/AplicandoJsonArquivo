// ==========================================
// VARIÁVEIS
// ==========================================

let alunos = [];

const listaAlunos =
    document.getElementById("listaAlunos");

const campoBusca =
    document.getElementById("campoBusca");

const status =
    document.getElementById("status");

const btnTodos =
    document.getElementById("btnTodos");

const btnAprovados =
    document.getElementById("btnAprovados");

const btnReprovados =
    document.getElementById("btnReprovados");


// ==========================================
// BUSCAR JSON EXTERNO
// ==========================================

async function carregarAlunos() {

    try {

        status.textContent =
            "Carregando alunos...";

        // Faz uma requisição para o arquivo JSON
        const resposta =
            await fetch("http://alunos.json");

        // Verifica se houve erro
        if (!resposta.ok) {
            throw new Error(
                "Não foi possível carregar o JSON."
            );
        }

        // Converte a resposta para JSON
        alunos = await resposta.json();

        console.log(alunos);

        status.textContent =
            `${alunos.length} alunos carregados.`;

        // Mostra os alunos na tela
        mostrarAlunos(alunos);

    } catch (erro) {

        console.error(erro);

        status.textContent =
            "Erro ao carregar os alunos.";

    }

}


// ==========================================
// MOSTRAR ALUNOS
// ==========================================

function mostrarAlunos(lista) {

    listaAlunos.innerHTML = "";

    if (lista.length === 0) {

        listaAlunos.innerHTML = `
            <p>Nenhum aluno encontrado.</p>
        `;

        return;
    }

    lista.forEach(function(aluno) {

        let situacao;
        let classe;

        if (aluno.nota >= 6) {

            situacao = "Aprovado";
            classe = "aprovado";

        } else {

            situacao = "Reprovado";
            classe = "reprovado";

        }

        const card =
            document.createElement("div");

        card.classList.add("card");

        card.innerHTML = `
            <h2>${aluno.nome}</h2>

            <p>
                <strong>Idade:</strong>
                ${aluno.idade}
            </p>

            <p>
                <strong>Curso:</strong>
                ${aluno.curso}
            </p>

            <p>
                <strong>Nota:</strong>
                ${aluno.nota}
            </p>

            <p class="${classe}">
                ${situacao}
            </p>
        `;

        listaAlunos.appendChild(card);

    });

}


// ==========================================
// PESQUISAR ALUNO
// ==========================================

campoBusca.addEventListener(
    "input",
    function() {

        const texto =
            campoBusca.value.toLowerCase();

        const resultado =
            alunos.filter(function(aluno) {

                return aluno.nome
                    .toLowerCase()
                    .includes(texto);

            });

        mostrarAlunos(resultado);

    }
);


// ==========================================
// MOSTRAR TODOS
// ==========================================

btnTodos.addEventListener(
    "click",
    function() {

        campoBusca.value = "";

        mostrarAlunos(alunos);

    }
);


// ==========================================
// MOSTRAR APROVADOS
// ==========================================

btnAprovados.addEventListener(
    "click",
    function() {

        campoBusca.value = "";

        const aprovados =
            alunos.filter(function(aluno) {

                return aluno.nota >= 6;

            });

        mostrarAlunos(aprovados);

    }
);


// ==========================================
// MOSTRAR REPROVADOS
// ==========================================

btnReprovados.addEventListener(
    "click",
    function() {

        campoBusca.value = "";

        const reprovados =
            alunos.filter(function(aluno) {

                return aluno.nota < 6;

            });

        mostrarAlunos(reprovados);

    }
);


// ==========================================
// INICIAR A APLICAÇÃO
// ==========================================

carregarAlunos();
