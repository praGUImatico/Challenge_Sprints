// JavaScript principal para o site Challenger ONG Turma do Bem

document.addEventListener('DOMContentLoaded', function() {
    // Navegação suave entre páginas
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active de todos os links
            navLinks.forEach(l => l.classList.remove('active'));
            // Adiciona active ao link clicado
            this.classList.add('active');
        });
    });

    // Efeito hover nos botões de contato
    const contactBtns = document.querySelectorAll('.contact-btn');
    
    contactBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const btnText = this.textContent;
            
            // Simular ação do botão
            switch(btnText) {
                case 'Instagram':
                    alert('Redirecionando para Instagram...');
                    break;
                case 'Site':
                    alert('Redirecionando para o site...');
                    break;
                case 'Linkedin':
                    alert('Redirecionando para LinkedIn...');
                    break;
                case 'Facebook':
                    alert('Redirecionando para Facebook...');
                    break;
                case 'Endereço':
                    alert('Mostrando endereço...');
                    break;
            }
        });
    });

    // Animação suave para elementos
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observar elementos para animação
    const animateElements = document.querySelectorAll('.faq-item, .team-member, .contact-btn');
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Efeito de hover no logo
    const logoContainer = document.querySelector('.logo-container');
    if (logoContainer) {
        logoContainer.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.05)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        logoContainer.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }

    // Efeito de hover no speech bubble
    const speechBubble = document.querySelector('.speech-bubble');
    if (speechBubble) {
        speechBubble.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        speechBubble.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    }
});
