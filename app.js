'use strict'

// BUSCA DOS CURSOS
async function buscarCursos() {
    const url = 'https://lion-school-backend.onrender.com/cursos'
    const response = await fetch(url)
    const cursos = await response.json()

    return cursos
}

// BOTÕES DOS CURSOS
const btnCursoDS    = document.getElementById('btnCursoDS')
const btnCursoRedes = document.getElementById('btnCursoRedes')

// TELAS
const secInicio = document.getElementById('secInicio')
const secCursos = document.getElementById('secCursos')
const secPerfil = document.getElementById('secPerfil')

// CONTAINERS
const listaAlunos = document.getElementById('listaAlunos')
const tituloCurso = document.getElementById('tituloCurso')

// PERFIL
const boxPerfil       = document.getElementById('boxPerfil')
const boxEstatisticas = document.getElementById('boxEstatisticas')

// BOTÃO VOLTAR / SAIR
const btnVoltar       = document.getElementById('btnVoltar')
const textoBtnVoltar  = document.getElementById('textoBtnVoltar')

/* ================== CURSOS NO BOTÃO DA TELA 1 ================== */

const carregarSiglasCursos = async () => {
    const listaCursos = await buscarCursos()

    const dsSigla = document.createElement('h1')
    dsSigla.textContent = listaCursos[0].sigla

    btnCursoDS.appendChild(dsSigla)

    const redesSigla = document.createElement('h1')
    redesSigla.textContent = listaCursos[1].sigla

    btnCursoRedes.appendChild(redesSigla)
}

/* ================== BUSCAR ALUNOS POR CURSO ================== */

async function buscarAlunosPorCurso(idCurso) {
    const url = `https://lion-school-backend.onrender.com/alunos?curso_id=${idCurso}`
    const response = await fetch(url)
    const alunos = await response.json()

    return alunos
}

/* ================== CRIAÇÃO DE CARD DO ALUNO ================== */

const criarCardAluno = (aluno) => {
    const card = document.createElement('div')
    card.classList.add('cardAluno')

    const fotoWrapper = document.createElement('div')
    fotoWrapper.classList.add('fotoWrapper')

    const foto = document.createElement('img')
    foto.src = aluno.foto 

    const nome = document.createElement('h2')
    nome.textContent = aluno.nome.toUpperCase()

    fotoWrapper.appendChild(foto)
    card.appendChild(fotoWrapper)
    card.appendChild(nome)

    card.addEventListener('click', () => {
        mostrarPerfilAluno(aluno.id)
    })

    return card
}

/* ================== EVENTOS DOS BOTÕES DE CURSO ================== */

btnCursoDS.addEventListener('click', async () => {
    secInicio.style.display = 'none'
    secPerfil.style.display = 'none'
    secCursos.style.display = 'flex'

    textoBtnVoltar.textContent = 'Voltar'

    listaAlunos.replaceChildren()

    const cursos = await buscarCursos()
    const dadosAlunos = await buscarAlunosPorCurso(cursos[0].id)

    tituloCurso.textContent = cursos[0].nome

    dadosAlunos.forEach(aluno => {
        const card = criarCardAluno(aluno)
        listaAlunos.appendChild(card)
    })
})

btnCursoRedes.addEventListener('click', async () => {
    secInicio.style.display = 'none'
    secPerfil.style.display = 'none'
    secCursos.style.display = 'flex'

    textoBtnVoltar.textContent = 'Voltar'

    listaAlunos.replaceChildren()

    const cursos = await buscarCursos()
    const dadosAlunos = await buscarAlunosPorCurso(cursos[1].id)

    tituloCurso.textContent = cursos[1].nome

    dadosAlunos.forEach(aluno => {
        const card = criarCardAluno(aluno)
        listaAlunos.appendChild(card)
    })
})

/* ================== BUSCAR UM ALUNO ESPECÍFICO ================== */

async function buscarAlunoPorId(id) {
    const url = `https://lion-school-backend.onrender.com/alunos/${id}`
    const response = await fetch(url)
    const aluno = await response.json()

    return aluno
}

/* ================== PERFIL DO ALUNO (TELA 3) ================== */

const mostrarPerfilAluno = async (id) => {
    const dadosAluno = await buscarAlunoPorId(id)

    boxEstatisticas.replaceChildren()
    boxPerfil.replaceChildren()

    const imgPerfil = document.createElement('img')
    imgPerfil.src = dadosAluno.foto

    const nomePerfil = document.createElement('h1')
    nomePerfil.textContent = dadosAluno.nome.toUpperCase()

    boxPerfil.appendChild(imgPerfil)
    boxPerfil.appendChild(nomePerfil)

    dadosAluno.desempenho.forEach((info, indice) => {
        const barra = document.createElement('div')
        barra.classList.add(`barra${indice + 1}`)

        const spanPorcentagem = document.createElement('span')
        spanPorcentagem.classList.add('valor')
        spanPorcentagem.textContent = info.valor

        const coluna = document.createElement('div')
        coluna.classList.add('coluna')

        const preenchimento = document.createElement('div')
        preenchimento.classList.add('preenchimento')
        preenchimento.style.height = `${info.valor}%`

        coluna.appendChild(preenchimento)

        const spanLegenda = document.createElement('span')
        spanLegenda.classList.add('legenda')
        spanLegenda.textContent = info.categoria

        barra.appendChild(spanPorcentagem)
        barra.appendChild(coluna)
        barra.appendChild(spanLegenda)

        boxEstatisticas.appendChild(barra)
    })

    secCursos.style.display = 'none'
    secPerfil.style.display = 'flex'

    textoBtnVoltar.textContent = 'Voltar'
}

/* ================== BOTÃO VOLTAR / SAIR ================== */

btnVoltar.addEventListener('click', () => {
    const visInicio = getComputedStyle(secInicio).display
    const visCursos = getComputedStyle(secCursos).display
    const visPerfil = getComputedStyle(secPerfil).display

    if (visInicio === 'flex') {
        return
    } else if (visCursos === 'flex') {
        secInicio.style.display = 'flex'
        secCursos.style.display = 'none'
        secPerfil.style.display = 'none'

        textoBtnVoltar.textContent = 'Sair'
    } else if (visPerfil === 'flex') {
        secInicio.style.display = 'none'
        secCursos.style.display = 'flex'
        secPerfil.style.display = 'none'

        textoBtnVoltar.textContent = 'Voltar'
    }
})

/* ================== INICIALIZAÇÃO ================== */

window.addEventListener('DOMContentLoaded', carregarSiglasCursos)