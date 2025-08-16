document.addEventListener('DOMContentLoaded', function() {
    // Seleccionar todos los títulos de las cajas
    const cajaTitulos = document.querySelectorAll('.caja-titulo');
    
    // Añadir evento click a cada título
    cajaTitulos.forEach(titulo => {
        titulo.addEventListener('click', function() {
            // Encontrar el contenido asociado a este título
            const contenido = this.nextElementSibling;
            
            // Alternar la clase 'mostrar' para el contenido
            contenido.classList.toggle('mostrar');
            
            // Cerrar los demás contenidos abiertos (opcional)
            cajaTitulos.forEach(otroTitulo => {
                if (otroTitulo !== this) {
                    otroTitulo.nextElementSibling.classList.remove('mostrar');
                }
            });
        });
    });
});
// En el evento click, agregar esto:
contenido.classList.toggle('mostrar');
if (contenido.classList.contains('mostrar')) {
    const items = contenido.querySelectorAll('li');
    items.forEach((item, index) => {
        item.style.transitionDelay = `${index * 0.1}s`;
    });
}