// Countdown de Escassez (Gatilho de Urgência)
let copiesLeft = 100;

function updateCountdown() {
    const countdownElements = document.querySelectorAll(".countdown");
    countdownElements.forEach(element => {
        element.textContent = copiesLeft;
    });
}

// Simula diminuição de cópias disponíveis
function decreaseCountdown() {
    if (copiesLeft > 15) {
        copiesLeft -= Math.floor(Math.random() * 3) + 1;
        updateCountdown();
        
        // Intervalo aleatório entre 5 e 15 segundos
        const nextUpdate = (Math.random() * 10000) + 5000;
        setTimeout(decreaseCountdown, nextUpdate);
    }
}

// Inicia o countdown após 3 segundos
setTimeout(decreaseCountdown, 3000);

// FAQ Accordion
const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {
    const question = item.querySelector(".faq-question");
    
    question.addEventListener("click", () => {
        // Fecha outros itens
        faqItems.forEach(otherItem => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
            }
        });
        
        // Toggle do item clicado
        item.classList.toggle("active");
    });
});

// Smooth Scroll para CTAs (agora redireciona para Hotmart)
const ctaButtons = document.querySelectorAll("a[href^=\"#\"]");

ctaButtons.forEach(button => {
    button.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = button.getAttribute("href");
        if (targetId === "#formulario") {
            window.open("https://pay.hotmart.com/A102254153S", "_blank");
        } else {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        }
    });
});

// Máscara de telefone (mantida caso o usuário queira reintroduzir um formulário local no futuro, mas não utilizada atualmente)
const telefoneInput = document.getElementById("telefone");
if (telefoneInput) {
    telefoneInput.addEventListener("input", (e) => {
        let value = e.target.value.replace(/\D/g, "");
        
        if (value.length <= 11) {
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
            }
        }
        
        e.target.value = value;
    });
}

// Animação de entrada dos elementos ao scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -100px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

// Aplica animação aos cards
const animatedElements = document.querySelectorAll(".benefit-card, .testimonial-card, .faq-item");

animatedElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(element);
});

// Tracking de cliques nos CTAs (para análise de conversão)
const allCTAs = document.querySelectorAll(".cta-button");

allCTAs.forEach(cta => {
    cta.addEventListener("click", () => {
        console.log("CTA clicado:", {
            text: cta.textContent,
            position: cta.closest("section")?.className || "unknown",
            timestamp: new Date().toISOString()
        });
    });
});

// Exit Intent Popup (Gatilho de Última Chance)
let exitIntentShown = false;

document.addEventListener("mouseleave", (e) => {
    if (e.clientY <= 0 && !exitIntentShown) {
        exitIntentShown = true;
        
        const showExitPopup = confirm(
            "⚠️ ESPERE! NÃO PERCA ESTA OPORTUNIDADE!\n\n" +
            "Você está prestes a deixar esta página sem garantir sua cópia de \"A Ciência da Sedução\".\n\n" +
            "✓ 50% de desconto por tempo limitado\n" +
            "✓ Bônus exclusivo grátis\n" +
            "✓ Garantia de 7 dias\n\n" +
            "Clique em OK para ser redirecionado e garantir sua cópia agora!"
        );
        
        if (showExitPopup) {
            window.open("https://pay.hotmart.com/A102254153S", "_blank");
        }
    }
});

// Prova Social Dinâmica (Notificações de compra)
const nomesFicticios = [
    "João Silva", "Pedro Santos", "Carlos Oliveira", "Rafael Costa",
    "Lucas Ferreira", "Bruno Almeida", "Gustavo Lima", "Felipe Rocha",
    "Thiago Martins", "Diego Souza", "Rodrigo Pereira", "Marcelo Ribeiro"
];

const cidadesFicticias = [
    "São Paulo - SP", "Rio de Janeiro - RJ", "Belo Horizonte - MG",
    "Curitiba - PR", "Porto Alegre - RS", "Brasília - DF",
    "Salvador - BA", "Fortaleza - CE", "Recife - PE", "Manaus - AM"
];

function showSocialProofNotification() {
    const nome = nomesFicticios[Math.floor(Math.random() * nomesFicticias.length)];
    const cidade = cidadesFicticias[Math.floor(Math.random() * cidadesFicticias.length)];
    const minutosAtras = Math.floor(Math.random() * 30) + 1;
    
    const notification = document.createElement("div");
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        left: 20px;
        background: linear-gradient(135deg, #1a1f3a 0%, #2a2f4a 100%);
        color: white;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        border-left: 4px solid #00ff88;
        z-index: 1000;
        max-width: 300px;
        animation: slideIn 0.5s ease;
    `;
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 15px;">
            <div style="font-size: 2rem;">✅</div>
            <div>
                <div style="font-weight: 600; margin-bottom: 5px;">${nome}</div>
                <div style="font-size: 0.9rem; color: #b0b0b0;">${cidade}</div>
                <div style="font-size: 0.85rem; color: #00ff88; margin-top: 5px;">Comprou há ${minutosAtras} minutos</div>
            </div>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    // Remove a notificação após 5 segundos
    setTimeout(() => {
        notification.style.animation = "slideOut 0.5s ease";
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 500);
    }, 5000);
}

// Adiciona animações CSS para as notificações
const style = document.createElement("style");
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(-100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(-100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mostra primeira notificação após 10 segundos
setTimeout(() => {
    showSocialProofNotification();
    
    // Continua mostrando notificações a cada 20-40 segundos
    setInterval(() => {
        showSocialProofNotification();
    }, (Math.random() * 20000) + 20000);
}, 10000);

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
    console.log("Landing Page: A Ciência da Sedução - Carregada com sucesso!");
    updateCountdown();
});
