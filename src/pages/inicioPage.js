const inicioPage = () => {
    const contentPage = document.createElement('section');

    const titulo = document.createElement('h2');
    titulo.textContent = 'Currency Converter';

    const subtitulo = document.createElement('h3');
    subtitulo.textContent = 'Conversión de divisas';

    

    contentPage.appendChild(titulo);
    contentPage.appendChild(subtitulo);
    return contentPage;
}

export default inicioPage;