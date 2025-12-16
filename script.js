document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('#sidebar-nav .nav-link');
    const sections = document.querySelectorAll('.seccion');

    // 1. Manejar el Scroll Suave al hacer clic en el menú
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('data-target');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Función nativa para scroll suave
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // 2. Manejar el estado 'activo' al hacer scroll
    window.addEventListener('scroll', () => {
        let current = '';

        // Determinar qué sección está actualmente en la vista
        sections.forEach(section => {
            // Obtener la posición del top de la sección
            const sectionTop = section.offsetTop;
            // Altura de la sección
            const sectionHeight = section.clientHeight;
            
            // Usamos un offset (margen) de 100px para que se active antes de llegar al top exacto
            if (scrollY >= sectionTop - 100) {
                current = section.getAttribute('id');
            }
        });

        // Remover la clase 'active' de todos los enlaces
        navLinks.forEach(link => {
            link.classList.remove('active');
        });

        // Añadir la clase 'active' al enlace correspondiente
        if (current) {
            const activeLink = document.getElementById(`link-${current}`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        } else {
            // Si estamos muy arriba (antes de la primera sección), activa el primer link
             document.getElementById('link-experiencia').classList.add('active');
        }
    });

    // Asegurar que el scroll al inicio del body active la primera sección
    document.getElementById('link-experiencia').classList.add('active');
});