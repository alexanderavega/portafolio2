document.addEventListener('DOMContentLoaded', function () {
    // Botón del menú hamburguesa
    const menuBtn = document.querySelector('.menu-btn');
    const menu = document.querySelector('.menu');
    
    // Función para alternar el menú hamburguesa
    function toggleMenu() {
      menu.classList.toggle('mostrar');
      menuBtn.classList.toggle('open');
      console.log("El menú hamburguesa fue clickeado.");
    }
  
    // Verificar existencia del botón del menú
    if (menuBtn && menu) {
      menuBtn.addEventListener('click', toggleMenu);
    } else {
      console.log("El botón de menú o el menú no se encontró.");
    }
  
    // Proyectos y funcionalidad del modal
    const proyectos = document.querySelectorAll('#proyectos .proyecto');
    const modal = document.getElementById('modal');
    const modalTitulo = document.getElementById('modal-titulo');
    const modalDescripcion = document.getElementById('modal-descripcion');
    const cerrarModal = document.querySelector('.cerrar');
  
    // Función para mostrar el modal del proyecto
    function showModal(proyecto) {
      modalTitulo.textContent = proyecto.querySelector('h3').textContent;
      modalDescripcion.textContent = proyecto.querySelector('p').textContent;
      modal.style.display = 'flex'; // Muestra el modal
    }
  
    // Añadir evento de clic para cada proyecto
    proyectos.forEach(proyecto => {
      proyecto.addEventListener('click', function () {
        showModal(proyecto);
      });
    });
  
    // Función para cerrar el modal
    function closeModal() {
      modal.style.display = 'none'; // Oculta el modal
    }
  
    // Evento para cerrar el modal al hacer clic en la "x"
    if (cerrarModal) {
      cerrarModal.addEventListener('click', closeModal);
    }
  
    // Evento para cerrar el modal al hacer clic fuera de él
    window.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal(); // Oculta el modal si se hace clic fuera
      }
    });
  
    // Efectos de desplazamiento
    const secciones = document.querySelectorAll('.seccion');
  
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    });
  
    secciones.forEach(seccion => {
      observer.observe(seccion);
    });
  
    // Anclajes suaves
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
          behavior: 'smooth'
        });
      });
    });
  
  });
  