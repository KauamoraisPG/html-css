const imagens = document.querySelectorAll('.foto img')
const btn = document.getElementById('btn-fechar')
const foto = document.getElementById('foto-zoom')
const fotoSrc = document.getElementById('fotoSelecionada')

imagens.forEach(imagem => {
    imagem.addEventListener('click', () => {
        const fotoSelecionada = imagem.src
        fotoSrc.src = fotoSelecionada

        btn.style.display = 'flex'
        foto.style.display = 'flex'
    })
})

btn.addEventListener('click', () => {
    btn.style.display = 'none'
    foto.style.display = 'none'
})

foto.addEventListener('click', (event) => {
    if (event.target === foto) {
        btn.style.display = 'none'
        foto.style.display = 'none'
    }
})