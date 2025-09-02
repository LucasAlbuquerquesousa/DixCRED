// Menu Mobile
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Header Scroll Effect
let lastScrollTop = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = target.offsetTop - headerHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Animação dos números estatísticos
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
    };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalNumber = target.textContent;
                let currentNumber = 0;
                
                // Extrair apenas números para animação
                const numberMatch = finalNumber.match(/\d+/);
                if (numberMatch) {
                    const targetNumber = parseInt(numberMatch[0]);
                    const increment = targetNumber / 50;
                    const suffix = finalNumber.replace(/\d+/, '');
                    
                    const updateCounter = () => {
                        if (currentNumber < targetNumber) {
                            currentNumber += increment;
                            target.textContent = Math.floor(currentNumber) + suffix;
                            requestAnimationFrame(updateCounter);
                        } else {
                            target.textContent = finalNumber;
                        }
                    };
                    
                    updateCounter();
                }
                
                counterObserver.unobserve(target);
            }
        });
    }, observerOptions);

    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Animações de entrada dos elementos (simplificada)
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Garantir que imagens filhas mantenham visibilidade
                const images = entry.target.querySelectorAll('img');
                images.forEach(img => {
                    img.style.opacity = '1';
                });
            }
        });
    }, observerOptions);

    // Elementos para animar (sem incluir imagens diretamente)
    const animatedElements = document.querySelectorAll(`
        .service-card,
        .review-card,
        .bank-item,
        .contact-card,
        .section-header,
        .about-text,
        .about-image
    `);

    animatedElements.forEach((el, index) => {
        // Usar apenas fade-in para evitar conflitos
        el.classList.add('fade-in');
        observer.observe(el);
    });
}

// Formulário de contato
function setupContactForm() {
    const form = document.querySelector('.form');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envio do formulário
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            // Mostrar estado de carregamento
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Enviando...';
            submitBtn.disabled = true;
            
            // Simular processo de envio
            setTimeout(() => {
                // Mostrar sucesso
                submitBtn.innerHTML = '<i class="fas fa-check"></i> Enviado!';
                submitBtn.style.background = 'var(--primary-green)';
                
                // Resetar formulário
                setTimeout(() => {
                    form.reset();
                    submitBtn.innerHTML = originalText;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    
                    // Mostrar mensagem de sucesso
                    showNotification('Mensagem enviada com sucesso! Entraremos em contato em breve.', 'success');
                }, 2000);
            }, 2000);
        });
    }
}

// Sistema de notificações
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Adicionar estilos da notificação
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? 'var(--primary-green)' : 'var(--primary-orange)'};
        color: var(--pure-white);
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px var(--shadow-dark);
        z-index: 10000;
        transform: translateX(300px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remover após 5 segundos
    setTimeout(() => {
        notification.style.transform = 'translateX(300px)';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Parallax sutil no hero
function setupParallax() {
    const heroBackground = document.querySelector('.hero-background');
    const floatingCards = document.querySelectorAll('.floating-card');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.3;
        
        if (heroBackground) {
            heroBackground.style.transform = `translateY(${rate}px) skewX(-15deg)`;
        }
        
        floatingCards.forEach((card, index) => {
            const cardRate = scrolled * (0.1 + index * 0.05);
            card.style.transform = `translateY(${cardRate}px)`;
        });
    });
}

// Efeito de digitação no título hero
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Carregar bancos dinamicamente (para casos onde as imagens não carregam)
function loadBankLogos() {
    const bankItems = document.querySelectorAll('.bank-item');
    
    bankItems.forEach(item => {
        const img = item.querySelector('img');
        if (img) {
            img.onerror = function() {
                // Se a imagem não carregar, criar um placeholder
                const placeholder = document.createElement('div');
                placeholder.className = 'bank-placeholder';
                placeholder.innerHTML = `
                    <i class="fas fa-university"></i>
                    <span>Banco Parceiro</span>
                `;
                placeholder.style.cssText = `
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 0.5rem;
                    color: var(--medium-gray);
                    font-size: 0.9rem;
                `;
                
                item.replaceChild(placeholder, img);
            };
        }
    });
}

// Efeito hover nos cartões de serviço
function setupServiceCardEffects() {
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1.1) rotate(10deg)';
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.service-icon');
            icon.style.transform = 'scale(1) rotate(0deg)';
        });
    });
}

// Carousel de avaliações (se houver mais de 3)
function setupReviewsCarousel() {
    const reviewsGrid = document.querySelector('.reviews-grid');
    const reviewCards = document.querySelectorAll('.review-card');
    
    if (reviewCards.length > 3) {
        // Implementar carousel automático se houver muitas avaliações
        let currentIndex = 0;
        
        setInterval(() => {
            reviewCards.forEach((card, index) => {
                card.style.transform = `translateX(${(index - currentIndex) * 110}%)`;
            });
            
            currentIndex = (currentIndex + 1) % reviewCards.length;
        }, 5000);
    }
}

// Animação de loading da página
function setupPageLoading() {
    window.addEventListener('load', () => {
        // Remover qualquer overlay de loading se existir
        const loader = document.querySelector('.page-loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }
        
        // Animar elementos principais
        const heroTitle = document.querySelector('.hero-title .title-line:first-child');
        const heroAccent = document.querySelector('.hero-title .title-line.accent');
        
        if (heroTitle && heroAccent) {
            setTimeout(() => {
                heroTitle.style.animation = 'slideInLeft 1s ease forwards';
            }, 300);
            
            setTimeout(() => {
                heroAccent.style.animation = 'slideInRight 1s ease forwards';
            }, 600);
        }
    });
}

// Integração com WhatsApp Analytics (opcional)
function trackWhatsAppClicks() {
    const whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]');
    
    whatsappLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Analytics tracking (implementar conforme necessário)
            console.log('WhatsApp link clicked');
            
            // Opcional: mostrar notificação
            showNotification('Redirecionando para o WhatsApp...', 'info');
        });
    });
}

// Validação do formulário
function setupFormValidation() {
    const inputs = document.querySelectorAll('.form input, .form select, .form textarea');
    
    inputs.forEach(input => {
        input.addEventListener('blur', function() {
            validateField(this);
        });
        
        input.addEventListener('input', function() {
            // Remover mensagem de erro ao digitar
            this.style.borderColor = '';
            const errorMsg = this.parentNode.querySelector('.error-message');
            if (errorMsg) {
                errorMsg.remove();
            }
        });
    });
}

function validateField(field) {
    let isValid = true;
    let errorMessage = '';
    
    // Remover mensagem de erro anterior
    const existingError = field.parentNode.querySelector('.error-message');
    if (existingError) {
        existingError.remove();
    }
    
    // Validações específicas
    if (field.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(field.value) && field.value !== '') {
            isValid = false;
            errorMessage = 'E-mail inválido';
        }
    }
    
    if (field.type === 'tel') {
        const phoneRegex = /^[\d\s\(\)\-\+]{10,}$/;
        if (!phoneRegex.test(field.value) && field.value !== '') {
            isValid = false;
            errorMessage = 'Telefone inválido';
        }
    }
    
    if (field.hasAttribute('required') && field.value.trim() === '') {
        isValid = false;
        errorMessage = 'Campo obrigatório';
    }
    
    // Mostrar erro se necessário
    if (!isValid) {
        field.style.borderColor = 'var(--primary-orange)';
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = errorMessage;
        errorDiv.style.cssText = `
            color: var(--primary-orange);
            font-size: 0.8rem;
            margin-top: 0.5rem;
        `;
        field.parentNode.insertBefore(errorDiv, field.nextSibling);
    }
    
    return isValid;
}

// Inicialização
document.addEventListener('DOMContentLoaded', function() {
    // Configurar todas as funcionalidades
    animateCounters();
    setupScrollAnimations();
    setupContactForm();
    setupParallax();
    loadBankLogos();
    setupServiceCardEffects();
    setupReviewsCarousel();
    setupPageLoading();
    trackWhatsAppClicks();
    setupFormValidation();
    setupImageLoading(); // Novo sistema de imagens
    
    // Configurar observador para elementos animados
    const fadeElements = document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .scale-in');
    fadeElements.forEach(el => {
        el.style.transition = 'all 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    });
});

// Função para destacar seção ativa no menu
function highlightActiveSection() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.pageYOffset >= sectionTop && 
                window.pageYOffset < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

// Adicionar estilo para link ativo
const style = document.createElement('style');
style.textContent = `
    .nav-menu a.active {
        color: var(--primary-orange) !important;
    }
    
    .nav-menu a.active::after {
        width: 100% !important;
    }
`;
document.head.appendChild(style);

// Ativar highlight de seção
highlightActiveSection();

// Sistema de carregamento de imagens simples
function setupImageLoading() {
    const images = document.querySelectorAll('img');
    
    images.forEach(img => {
        // Garantir que imagens estejam sempre visíveis
        img.style.opacity = '1';
        
        // Adicionar efeito de hover suave
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        // Fallback para imagens que não carregam
        img.addEventListener('error', function() {
            this.style.opacity = '0.5';
            console.log('Erro ao carregar imagem:', this.src);
        });
    });
}
