    //Variaveis usadas
var testador = 1
var skill = document.querySelector('.skills')
var forma = document.querySelector('.formacao')
var proj = document.querySelector('.projetos')

    //Funções para rolagem
function inicio() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    })
}

function skills() {
    skill.scrollIntoView({
        behavior: 'smooth'
    })
}

function formacao() {
    forma.scrollIntoView({
        behavior: 'smooth'
    })
}

function projetos() {
    proj.scrollIntoView({
        behavior: 'smooth'
    })
}

    //Função para mudança das cores
function tema() {
    if (testador == 1){
        document.body.classList.add('escuro')
        testador = 0
    } else if (testador == 0){
        document.body.classList.remove('escuro')
        testador = 1
    }
}