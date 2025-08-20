const input = document.querySelector('.Login-input');
const button = document.querySelector('.Login-button');
const form = document.querySelector('.Login-form'); // CORRIGIDO: Adicionado o '.' para selecionar a classe

const validateinput = (event) => { // Melhor usar 'event' ou desestruturar '{ target }'
    console.log(event.target.value);
    if (event.target.value.length > 2) { // CORRIGIDO: Usando 'event.target'
        button.removeAttribute('disabled');
    } else {
        button.setAttribute('disabled', ''); // Boa prática: segundo argumento para setAttribute
    }
}

const handleSubmit = (event) => {
    event.preventDefault(); // CORRIGIDO: 'P' maiúsculo em 'preventDefault'
    localStorage.setItem('player', input.value)
    window.location = 'game.html';
    // Aqui você adicionaria a lógica para iniciar o jogo, por exemplo:
    // localStorage.setItem('playerName', input.value);
    // window.location.href = 'game.html'; // Redireciona para a página do jogo
}

input.addEventListener('input', validateinput);
form.addEventListener('submit', handleSubmit);