import './sass/app.scss';

import menu from './components/menu';
import header from './components/header';
import footer from './components/footer';

import inicioPage from './pages/InicioPage';
import gestionPage from './pages/gestionPage';

const routesPages = (namePage) => {//centralizar el ingreso a las paginas 
// que hacen parte del menu
    const content = document.getElementById('content-page');
    content.innerHTML = '';
    switch(namePage){
    // EN LOS CASOS SE PONE EL NOMBRE DE LA PAGINA
        case 'Gestión de tasas de divisas':
            content.appendChild(gestionPage());
            break;
        default: //INICIOPAGE Y CONVERSION DE DIVISAS SON LA MISMA, SON LA PREDETERMINADA.
            content.appendChild(inicioPage());
            break;
    }
}
const page = document.getElementById('page');
page.appendChild(header());
page.appendChild(menu((namePage)=>routesPages(namePage)));//estamos haciendo callback de otra forma

const contentPage = document.createElement('main');//este es el cuerpo de la pagina
contentPage.setAttribute('id','content-page');//este es el cuerpo de la pagina
page.appendChild(contentPage);
routesPages('default');//aca controlo las paginas que creo

page.appendChild(footer());