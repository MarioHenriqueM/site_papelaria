// Adicionar classe active ao item do menu quando clicado
document.addEventListener('DOMContentLoaded', function() {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Adicionar efeito de rolagem suave para os links de âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Adicionar interatividade aos cards de categoria
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('click', function() {
            const categoryName = this.querySelector('h4').textContent;
            alert(`Você selecionou a categoria: ${categoryName}`);
        });
    });
    
    // Adicionar funcionalidade ao formulário de newsletter
    const newsletterForm = document.querySelector('.input-group');
    if(newsletterForm) {
        const newsletterButton = newsletterForm.querySelector('button');
        const newsletterInput = newsletterForm.querySelector('input');
        
        newsletterButton.addEventListener('click', function() {
            if(newsletterInput.value) {
                alert(`Obrigado por se inscrever com o email: ${newsletterInput.value}`);
                newsletterInput.value = '';
            } else {
                alert('Por favor, digite seu email para se inscrever.');
            }
        });
    }
    
    // Adicionar funcionalidade ao formulário de contato
    const contactForm = document.querySelector('form');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
            this.reset();
        });
    }
    
    // Adicionar funcionalidade aos botões de compra
    const buyButtons = document.querySelectorAll('.btn-primary');
    buyButtons.forEach(button => {
        if(button.textContent === 'Comprar') {
            button.addEventListener('click', function(e) {
                e.preventDefault();
                const productName = this.closest('.card-body').querySelector('.card-title').textContent;
                alert(`Produto "${productName}" adicionado ao carrinho!`);
            });
        }
    });
});