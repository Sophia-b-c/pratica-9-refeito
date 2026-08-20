const API_URL = "https://crudcrud.com/api/2e961abb2c8e47428a5e8bb31a7615fa/clientes";
//pegando os ids
const formulario = document.getElementById("formulario");
const nomeInput = document.getElementById("nome");
const emailInput = document.getElementById("email");
const telefoneInput = document.getElementById("telefone");
const listaClientes = document.getElementById("listaClientes");

//validando email
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

//get

function listarClientes() {
    fetch(API_URL)
        .then(response => response.json())
        .then(clientes => {
            clientes.forEach(cliente => {
                renderizarCliente(cliente);

            });
        })
        .catch(erro => {
            console.error("erro ao buscar clientes", erro)
        })
    }
    //função para mostrar cliente na tela
    function renderizarCliente(cliente) {
        const item = document.createElement("li");

        item.innerHTML = `
    <span>
            ${cliente.nome}
            - ${cliente.email}
            - ${cliente.telefone}
        </span>

        <button type="button">
            X
        </button>`;

        const botaoExcluir = item.querySelector("button");

        botaoExcluir.addEventListener("click", () => {
            excluirCliente(cliente._id, item)

        });
        //adiciona o li a listaClientes
        listaClientes.appendChild(item);
    }

    //post
    formulario.addEventListener("submit", (evento) => {
        evento.preventDefault();

        const nome = nomeInput.value.trim();
        const email = emailInput.value.trim();
        const telefone = telefoneInput.value.trim();

        if (!nome || !email) {
            alert("favor preencher todos os campos");
            return;
        }

        if (!emailRegex.test(email)) {
            alert("favor inserir um email valido");
            return;
        }

        const novoCliente = {
            nome: nome,
            email: email,
            telefone: telefone

        };

        //enviar para api
        fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(novoCliente)
        })

        .then(response => {
            if (!response.ok) {
                throw new Error("Erro ao cadastrar cliente");
            }

            return response.json();
        })
            .then(clienteSalvo => {

                // Mostra o cliente na tela
                renderizarCliente(clienteSalvo);


                // Limpa os campos
                limparFormulario();


                // Mensagem para o usuário
                alert("Cliente cadastrado com sucesso!");

            })

            .catch(erro => {

                console.error("Erro ao cadastrar cliente:", erro);

            });
    });

    function excluirCliente(id, elemento) {

        fetch(`${API_URL}/${id}`, {

            method: "DELETE"

        })

            .then(resposta => {

                if (!resposta.ok) {

                    throw new Error("Erro ao excluir cliente.");

                }


                // Se deu certo, remove da tela
                elemento.remove();


                alert("Cliente excluído com sucesso!");

            })

            .catch(erro => {

                console.error("Erro ao excluir cliente:", erro);

            });

    }


    // ==========================================
    // 5. LIMPAR FORMULÁRIO
    // ==========================================

    function limparFormulario() {

        nomeInput.value = "";

        emailInput.value = "";

        telefoneInput.value = "";

    }


    // ==========================================
    // 6. MÁSCARA DO TELEFONE
    // ==========================================

    telefoneInput.addEventListener("input", (evento) => {

        // Pega o que foi digitado
        let valor = evento.target.value;


        // Remove tudo que não for número
        valor = valor.replace(/\D/g, "");


        // Cria uma variável para montar o telefone
        let telefoneFormatado = "";


        // Coloca o DDD
        if (valor.length > 0) {

            telefoneFormatado =
                "(" + valor.substring(0, 2);

        }


        // Coloca o restante do telefone
        if (valor.length > 2) {

            telefoneFormatado +=
                ") " + valor.substring(2, 7);

        }


        // Coloca o hífen
        if (valor.length > 7) {

            telefoneFormatado +=
                "-" + valor.substring(7, 11);

        }


        // Coloca o telefone formatado no input
        evento.target.value = telefoneFormatado;

    });

    //executar get
    listarClientes();