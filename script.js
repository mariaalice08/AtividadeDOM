import BotaoConclui from "./componentes/conclui.js"
import BotaoExcluir from "./componentes/exclui.js"

const criarTarefa = (evento) => {
evento.preventDefault()

let lista = document.querySelector('[data-list]')
let input = document.querySelector('[data-form-input]')
let genero = document.querySelector('[data-form-genero]')
let valor = input.value
let valorGenero = genero.value
let tarefa = document.createElement('li')
tarefa.classList.add('task')

tarefa.innerHTML = "<p class='content'>Filme: "+ valor +" <br> Gênero: "+ valorGenero +"</p>"
tarefa.appendChild(BotaoConclui())
tarefa.appendChild(BotaoExcluir())
lista.appendChild(tarefa)
input.value = ""
genero.value = ""
}

let novaTarefa = document.querySelector('[data-form-button]')
novaTarefa.addEventListener('click', criarTarefa)





// const BotaoConclui = () => {

// let botaoConclui = document.createElement('button')
// botaoConclui.classList.add('check-button')
// botaoConclui.innerHTML = "<img src='img/concluido.png'>"
// botaoConclui.addEventListener('click', (evento)=>{
// let tarefaCompleta = evento.target.parentElement
// tarefaCompleta.classList.toggle('concluida')
// })

// return botaoConclui
// } 
//   const BotaoExcluir = () => {

// let botaoExcluir = document.createElement('button')
// botaoExcluir.classList.add('delete-button')

// botaoExcluir.innerHTML = "<img src='img/excluir.png'>"

// botaoExcluir.addEventListener('click',(evento)=>{
// let tarefaCompleta = evento.target.parentElement
// tarefaCompleta.remove()
// })

// return botaoExcluir
// }


