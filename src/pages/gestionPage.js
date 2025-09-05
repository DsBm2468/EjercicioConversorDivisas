const gestionPage = () => {
    const contentPage = document.createElement('section');

    const titulo = document.createElement('h2');
    titulo.textContent = 'Gestión de tasas de divisas';

    contentPage.appendChild(titulo);
    return contentPage;
}

export default gestionPage;