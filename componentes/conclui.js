const BotaoConclui = () => {

let botaoConclui = document.createElement('button')
botaoConclui.classList.add('check-button')
botaoConclui.innerHTML = "<img src='img/concluido.png'>"
botaoConclui.addEventListener('click', (evento)=>{
let tarefaCompleta = evento.target.parentElement.parentElement
tarefaCompleta.classList.toggle('concluida')
})

return botaoConclui
}

export default BotaoConclui