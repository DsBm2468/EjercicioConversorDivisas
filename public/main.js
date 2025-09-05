/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/components/footer.js":
/*!**********************************!*\
  !*** ./src/components/footer.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst footer = () => {\r\n    const contentFoot = document.createElement('footer');\r\n    contentFoot.classList.add('footer');\r\n    const text = document.createElement('p');\r\n    text.textContent = '@2025';\r\n    contentFoot.appendChild(text);\r\n    return contentFoot;\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (footer);\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/components/footer.js?\n}");

/***/ }),

/***/ "./src/components/header.js":
/*!**********************************!*\
  !*** ./src/components/header.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst header = () => {\r\n    const cabecera = document.createElement('header');\r\n    cabecera.classList.add('header');\r\n\r\n    const menuBtn = document.createElement('button');\r\n    const iconoMenu = document.createElement('span');\r\n    iconoMenu.classList.add('material-symbols-outlined');\r\n    iconoMenu.textContent = 'settings';\r\n    menuBtn.appendChild(iconoMenu);\r\n    menuBtn.addEventListener('click', () => {//CONFIGURACION DEL MENU PARA QUE ESTE APAREZCA CON PRESIONAR UN BOTON\r\n        const menuContent = document.getElementById('menuPrincipal');\r\n        menuContent.classList.add('open');\r\n    });\r\n\r\n    const titulo = document.createElement('h1');\r\n    titulo.textContent = 'Configuración';\r\n\r\n    cabecera.appendChild(menuBtn);\r\n    cabecera.appendChild(titulo);\r\n    return cabecera; //LOMEJOR ES HACER ESTA LINEA PARA RETORNAR EL ELEMENTO CREADO\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (header);\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/components/header.js?\n}");

/***/ }),

/***/ "./src/components/menu.js":
/*!********************************!*\
  !*** ./src/components/menu.js ***!
  \********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst itemMenu = (text, onItemClick) => {\r\n    const li = document.createElement('li');\r\n    const button = document.createElement('button');\r\n\r\n    const span = document.createElement('span');\r\n    span.classList.add('material-symbols-outlined');\r\n    span.textContent = 'price_change'\r\n    button.appendChild(span);\r\n\r\n    button.innerHTML += text; //+= ES CONTATENAR LA INFORMACION QUE SE PRESENTARA CON EL BOTON\r\n    // ES LO MISMO QUE button.innerHTML = button.innerHTML + text;\r\n    button.addEventListener('click', () => onItemClick(text));\r\n    li.appendChild(button);\r\n    return li;\r\n};\r\n\r\nconst menu = (navegateTo) => {\r\n    const nav = document.createElement('nav');\r\n    nav.setAttribute('id', 'menuPrincipal');//identificar el elemento y seleccionarlo\r\n    nav.classList.add('menu');//se agregan las clases\r\n\r\n    const closeBtn = document.createElement('button');\r\n    closeBtn.classList.add('closeBtn'); //esta linea permite junto con los ajustes hechos en app.scss\r\n    // para la ubicación del boton closeBtn\r\n\r\n    const iconClose = document.createElement('span');\r\n    iconClose.classList.add('material-symbols-outlined');\r\n    iconClose.textContent = 'closes';\r\n    closeBtn.appendChild(iconClose);\r\n    closeBtn.addEventListener('click', () => {//captura el click del boton\r\n        nav.classList.remove('open');\r\n    });\r\n\r\n    const list = document.createElement('ul');\r\n\r\n    const options = ['Conversión de divisas','Gestión de tasas de divisas'];\r\n    for(let item of options){\r\n        //* navega hASTA ACÁ\r\n        list.appendChild(itemMenu(item, (text) => {\r\n            navegateTo(text);\r\n            nav.classList.remove('open');//esto hace que se devuelva antes de abrir\r\n        }));\r\n    }\r\n\r\n    const div = document.createElement('div');//este div es paraq contener a los elementos\r\n    div.appendChild(closeBtn);\r\n    div.appendChild(list);\r\n\r\n    nav.appendChild(div);\r\n    return nav;\r\n};\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (menu);\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/components/menu.js?\n}");

/***/ }),

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _sass_app_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sass/app.scss */ \"./src/sass/app.scss\");\n/* harmony import */ var _components_menu__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/menu */ \"./src/components/menu.js\");\n/* harmony import */ var _components_header__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/header */ \"./src/components/header.js\");\n/* harmony import */ var _components_footer__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/footer */ \"./src/components/footer.js\");\n/* harmony import */ var _pages_InicioPage__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./pages/InicioPage */ \"./src/pages/InicioPage.js\");\n/* harmony import */ var _pages_gestionPage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./pages/gestionPage */ \"./src/pages/gestionPage.js\");\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\n\r\nconst routesPages = (namePage) => {//centralizar el ingreso a las paginas \r\n// que hacen parte del menu\r\n    const content = document.getElementById('content-page');\r\n    content.innerHTML = '';\r\n    switch(namePage){\r\n    // EN LOS CASOS SE PONE EL NOMBRE DE LA PAGINA\r\n        case 'Gestión de tasas de divisas':\r\n            content.appendChild((0,_pages_gestionPage__WEBPACK_IMPORTED_MODULE_5__[\"default\"])());\r\n            break;\r\n        default: //INICIOPAGE Y CONVERSION DE DIVISAS SON LA MISMA, SON LA PREDETERMINADA.\r\n            content.appendChild((0,_pages_InicioPage__WEBPACK_IMPORTED_MODULE_4__[\"default\"])());\r\n            break;\r\n    }\r\n}\r\nconst page = document.getElementById('page');\r\npage.appendChild((0,_components_header__WEBPACK_IMPORTED_MODULE_2__[\"default\"])());\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/index.js?\n}");

/***/ }),

/***/ "./src/pages/InicioPage.js":
/*!*********************************!*\
  !*** ./src/pages/InicioPage.js ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst inicioPage = () => {\r\n    const contentPage = document.createElement('section');\r\n\r\n    const titulo = document.createElement('h2');\r\n    titulo.textContent = 'Currency Converter';\r\n\r\n    const subtit = document.createElement('h3');\r\n    titulo.textContent = 'Currency Converter';\r\n\r\n    contentPage.appendChild(titulo);\r\n    return contentPage;\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (inicioPage);\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/pages/InicioPage.js?\n}");

/***/ }),

/***/ "./src/pages/gestionPage.js":
/*!**********************************!*\
  !*** ./src/pages/gestionPage.js ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (__WEBPACK_DEFAULT_EXPORT__)\n/* harmony export */ });\nconst gestionPage = () => {\r\n    const contentPage = document.createElement('section');\r\n\r\n    const titulo = document.createElement('h2');\r\n    titulo.textContent = 'Gestión de tasas de divisas';\r\n\r\n    contentPage.appendChild(titulo);\r\n    return contentPage;\r\n}\r\n\r\n/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (gestionPage);\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/pages/gestionPage.js?\n}");

/***/ }),

/***/ "./src/sass/app.scss":
/*!***************************!*\
  !*** ./src/sass/app.scss ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n// extracted by mini-css-extract-plugin\n\n\n//# sourceURL=webpack://ejercicioconversordivisas/./src/sass/app.scss?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;