 const BotaoExcluir = () => {

let botaoExcluir = document.createElement('button')
botaoExcluir.classList.add('delete-button')

botaoExcluir.innerHTML = "<img src='img/excluir.png'>"

botaoExcluir.addEventListener('click',(evento)=>{
let tarefaCompleta = evento.target.parentElement.parentElement
tarefaCompleta.remove()
})

return botaoExcluir
}
export default BotaoExcluir