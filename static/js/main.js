document.addEventListener('DOMContentLoaded', function() {
    // Form submission with loading modal
    const form = document.getElementById('queryForm');
    const loadingModal = document.getElementById('loadingModal');
    const submitBtn = document.getElementById('submitBtn');
    
    if (form) {
    form.addEventListener('submit', function(e) {
        const selectedQuestion = document.getElementById('questionSelect');
        if (!selectedQuestion || !selectedQuestion.value) {
            e.preventDefault();
            alert('Please select a question before proceeding.');
            return;
        }
            
            // Show loading modal
            loadingModal.classList.remove('hidden');
            
            // Animate LLM status
            animateLLMStatus();
        });
    }
    
    // Auto-hide loading modal after 3 seconds (adjust based on actual API timing)
    if (loadingModal) {
        // This would be removed in production - just for demo
        setTimeout(() => {
            loadingModal.classList.add('hidden');
        }, 3000);
    }
    
    // Smooth scroll for better UX
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add click effect to cards
    document.querySelectorAll('.question-option').forEach(option => {
        option.addEventListener('click', function() {
            // Remove previous selections
            document.querySelectorAll('.question-option').forEach(opt => {
                opt.querySelector('.question-content').style.transform = '';
            });
            
            // Add subtle animation
            this.querySelector('.question-content').style.transform = 'scale(1.02)';
        });
    });
});

function animateLLMStatus() {
    const statusItems = document.querySelectorAll('.status-item');
    
    statusItems.forEach((item, index) => {
        setTimeout(() => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-20px)';
            
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, 100);
        }, index * 1000);
    });
}

// Add CSS for smooth transitions
const style = document.createElement('style');
style.textContent = `
    .status-item {
        transition: all 0.5s ease;
    }
    
    .question-content {
        transition: transform 0.2s ease;
    }
    
    .llm-panel {
        animation: fadeInUp 0.6s ease forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);