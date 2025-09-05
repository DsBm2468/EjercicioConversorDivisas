const itemMenu = (text, onItemClick) => {
    const li = document.createElement('li');
    const button = document.createElement('button');

    const span = document.createElement('span');
    span.classList.add('material-symbols-outlined');
    span.textContent = 'price_change'
    button.appendChild(span);

    button.innerHTML += text; //+= ES CONTATENAR LA INFORMACION QUE SE PRESENTARA CON EL BOTON
    // ES LO MISMO QUE button.innerHTML = button.innerHTML + text;
    button.addEventListener('click', () => onItemClick(text));
    li.appendChild(button);
    return li;
};

const menu = (navegateTo) => {
    const nav = document.createElement('nav');
    nav.setAttribute('id', 'menuPrincipal');//identificar el elemento y seleccionarlo
    nav.classList.add('menu');//se agregan las clases

    const closeBtn = document.createElement('button');
    closeBtn.classList.add('closeBtn'); //esta linea permite junto con los ajustes hechos en app.scss
    // para la ubicación del boton closeBtn

    const iconClose = document.createElement('span');
    iconClose.classList.add('material-symbols-outlined');
    iconClose.textContent = 'closes';
    closeBtn.appendChild(iconClose);
    closeBtn.addEventListener('click', () => {//captura el click del boton
        nav.classList.remove('open');
    });

    const list = document.createElement('ul');

    const options = ['Conversión de divisas','Gestión de tasas de divisas'];
    for(let item of options){
        //* navega hASTA ACÁ
        list.appendChild(itemMenu(item, (text) => {
            navegateTo(text);
            nav.classList.remove('open');//esto hace que se devuelva antes de abrir
        }));
    }

    const div = document.createElement('div');//este div es paraq contener a los elementos
    div.appendChild(closeBtn);
    div.appendChild(list);

    nav.appendChild(div);
    return nav;
};

export default menu;