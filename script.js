// Captura o formulário
const formulario = document.getElementById("formContato");

// Evento de envio
formulario.addEventListener("submit", function(event){

    event.preventDefault();

    let nome = document.getElementById("nome").value.trim();

    let email = document.getElementById("email").value.trim();

    let mensagem = document.getElementById("mensagem").value.trim();

    // Verifica se todos os campos foram preenchidos
    if(nome === "" || email === "" || mensagem === ""){

        alert("Preencha todos os campos.");

        return;

    }

    // Validação simples do e-mail
    if(!email.includes("@") || !email.includes(".")){

        alert("Digite um e-mail válido.");

        return;

    }

    alert("Mensagem enviada com sucesso!");

    formulario.reset();

});