//este lo necesito para agregarle el click
const botonMenu = document.querySelector('.hamb')
//este lo necesito para agregarle la clase
const menu = document.querySelector('#menu-principal')

botonMenu.addEventListener('click', () => {
    menu.classList.toggle('open') //agrega o quita clases, EPICO 
})