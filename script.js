// Função responsável por validar o formulário

function enviarFormulario(){

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;
    let mensagem = document.getElementById("mensagem").value;

    // Verifica se os campos estão vazios
    if(nome ==="" || email ==="" || mensagem ===""){
    alert("Por favor, preencha todos os campos!");
    return;
    }

    // Validação simples de e-mail
    if(!email.includes("@") || !email.includes(".")){
        alert("Digite um e-mail válido!");
        return;
    }

    // Mensagem de sucesso
    alert("Mensagem enviada com sucesso!");

    // Limpa os campos
    document.getElementById("nome").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mensagem").value = "";

}    

