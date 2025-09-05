const header = () => {
    const cabecera = document.createElement('header');
    cabecera.classList.add('header');

    const menuBtn = document.createElement('button');
    const iconoMenu = document.createElement('span');
    iconoMenu.classList.add('material-symbols-outlined');
    iconoMenu.textContent = 'settings';
    menuBtn.appendChild(iconoMenu);
    menuBtn.addEventListener('click', () => {//CONFIGURACION DEL MENU PARA QUE ESTE APAREZCA CON PRESIONAR UN BOTON
        const menuContent = document.getElementById('menuPrincipal');
        menuContent.classList.add('open');
    });

    const titulo = document.createElement('h1');
    titulo.textContent = 'Configuración';

    cabecera.appendChild(menuBtn);
    cabecera.appendChild(titulo);
    return cabecera; //LOMEJOR ES HACER ESTA LINEA PARA RETORNAR EL ELEMENTO CREADO
};

export default header;