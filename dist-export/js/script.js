// Modal Functions
function openContactModal() {
    document.getElementById('contactModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeContactModal() {
    document.getElementById('contactModal').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeContactModal();
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        closeContactModal();
    }
});

// Form Submission
function submitForm(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const city = document.getElementById('city').value;
    const project = document.getElementById('project').value;

    // Prepare data for webhook
    const data = {
        name: name,
        email: email,
        phone: phone,
        city: city,
        project: project,
        timestamp: new Date().toISOString()
    };

    // Send to Make webhook
    const webhookUrl = 'YOUR_MAKE_WEBHOOK_URL_HERE';
    
    if (webhookUrl === 'YOUR_MAKE_WEBHOOK_URL_HERE') {
        alert('Por favor, configure a URL do webhook do Make no arquivo js/script.js');
        return;
    }

    fetch(webhookUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    })
    .then(response => {
        // Show success message
        showSuccessMessage();
        
        // Reset form
        form.reset();
        
        // Close modal after 2 seconds
        setTimeout(() => {
            closeContactModal();
            // Redirect to WhatsApp
            const whatsappUrl = `https://wa.me/5511978868473?text=Olá! Tenho interesse em conhecer mais sobre as películas da ABC Film. Meu nome é ${name} e meu telefone é ${phone}.`;
            window.open(whatsappUrl, '_blank');
        }, 2000);
    })
    .catch(error => {
        console.error('Erro:', error);
        alert('Erro ao enviar formulário. Tente novamente.');
    });
}

// Show success message
function showSuccessMessage() {
    const modal = document.getElementById('contactModal');
    const modalContent = modal.querySelector('.modal-content');
    const originalContent = modalContent.innerHTML;
    
    modalContent.innerHTML = `
        <div style="text-align: center; padding: 40px 20px;">
            <div style="font-size: 48px; margin-bottom: 20px;">✓</div>
            <h2 style="color: #FF6B35; margin-bottom: 15px;">Orçamento Enviado!</h2>
            <p style="color: #D1D5DB; margin-bottom: 20px;">Obrigado! Seus dados foram recebidos com sucesso.</p>
            <p style="color: #9CA3AF; font-size: 14px;">Você será redirecionado para o WhatsApp em alguns segundos...</p>
        </div>
    `;
    
    // Restore original content after animation
    setTimeout(() => {
        modalContent.innerHTML = originalContent;
    }, 3000);
}

// Scroll to section
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// FAQ Toggle
function toggleFAQ(button) {
    const faqItem = button.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const icon = button.querySelector('.faq-icon');
    
    // Close other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
        if (item !== faqItem) {
            item.querySelector('.faq-answer').classList.remove('active');
            item.querySelector('.faq-icon').textContent = '+';
        }
    });
    
    // Toggle current FAQ
    answer.classList.toggle('active');
    icon.textContent = answer.classList.contains('active') ? '−' : '+';
}

// Testimonials Carousel
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const totalTestimonials = testimonials.length;

function showTestimonial(index) {
    const wrapper = document.querySelector('.testimonials-wrapper');
    const scrollPosition = index * -100;
    wrapper.style.transform = `translateX(${scrollPosition}%)`;
    
    // Update indicators
    document.querySelectorAll('.indicator').forEach((indicator, i) => {
        indicator.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
    showTestimonial(currentTestimonial);
}

function goToTestimonial(index) {
    currentTestimonial = index;
    showTestimonial(currentTestimonial);
}

// Auto-advance testimonials every 5 seconds
setInterval(nextTestimonial, 5000);

// Gallery Filter
function filterGallery(category) {
    const items = document.querySelectorAll('.gallery-item');
    const buttons = document.querySelectorAll('.filter-btn');
    
    // Update active button
    buttons.forEach(btn => {
        btn.classList.toggle('active', btn.textContent.toLowerCase().includes(category) || (category === 'todos' && btn.textContent === 'Todos'));
    });
    
    // Filter items
    items.forEach(item => {
        if (category === 'todos' || item.dataset.category === category) {
            item.style.display = 'block';
            setTimeout(() => item.style.opacity = '1', 10);
        } else {
            item.style.opacity = '0';
            setTimeout(() => item.style.display = 'none', 300);
        }
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements on page load
document.addEventListener('DOMContentLoaded', function() {
    // Initialize gallery
    filterGallery('todos');
    
    // Observe animated elements
    document.querySelectorAll('.service-card, .benefit-card, .video-card, .gallery-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
