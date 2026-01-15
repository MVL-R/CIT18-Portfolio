// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.innerHTML = navLinks.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Form Validation and Submission
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !subject || !message) {
            showNotification('Please fill in all fields', 'error');
            return;
        }
        
        // Email validation regex
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showNotification('Please enter a valid email address', 'error');
            return;
        }
        
        // In a real application, you would send the form data to a server here
        // For demonstration, we'll just show a success message
        showNotification(`Thank you ${name}! Your message has been sent. I'll get back to you soon.`, 'success');
        
        // Reset form
        contactForm.reset();
    });
    
    // Project Details Modal
    const projectButtons = document.querySelectorAll('.view-project-btn');
    
    projectButtons.forEach(button => {
        button.addEventListener('click', function() {
            const projectId = this.getAttribute('data-project');
            const projectTitle = this.closest('.project-content').querySelector('h3').textContent;
            
            // Show project details based on the project ID
            showProjectDetails(projectId, projectTitle);
        });
    });
    
    // Animate skill bars when they come into view
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const skillLevels = entry.target.querySelectorAll('.skill-level');
                skillLevels.forEach(level => {
                    const width = level.getAttribute('data-level') + '%';
                    // Set the width to animate
                    level.style.width = width;
                });
            }
        });
    }, observerOptions);
    
    // Observe the skills section
    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        observer.observe(skillsSection);
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = currentYear;
    }
    
    // Make heart icon in footer red
    const heartIcon = document.querySelector('footer .fa-heart');
    if (heartIcon) {
        heartIcon.style.color = '#e74c3c';
    }
    
    // Helper function to show notifications
    function showNotification(message, type) {
        // Remove any existing notification
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.position = 'fixed';
        notification.style.top = '20px';
        notification.style.right = '20px';
        notification.style.padding = '1rem 1.5rem';
        notification.style.borderRadius = '4px';
        notification.style.color = 'white';
        notification.style.fontWeight = '500';
        notification.style.zIndex = '9999';
        notification.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.2)';
        notification.style.transition = 'all 0.3s ease';
        
        if (type === 'success') {
            notification.style.backgroundColor = '#28a745';
        } else if (type === 'error') {
            notification.style.backgroundColor = '#dc3545';
        } else {
            notification.style.backgroundColor = '#17a2b8';
        }
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Remove notification after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateY(-20px)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 5000);
    }
    
    // Helper function to show project details
    function showProjectDetails(projectId, projectTitle) {
        // Project details data
        const projectDetails = {
            'API': {
                title: 'Monster Hunter API Project',
                description: 'An API that calls data from the Monster Hunter World API.',
                technologies: ['HTML', 'Javascript', 'CSS'],
            },
            'SinksRUs': {
                title: 'Task Management App',
                description: 'A collaborative task management tool with real-time updates, drag-and-drop functionality, and team collaboration features.',
                technologies: ['HTML', 'JavaScript', 'CSS'],
            },
        };
        
        const project = projectDetails[projectId] || {
            title: projectTitle,
            description: 'More details about this project will be available soon.'
        };
        
        // Create modal HTML
        const modalHTML = `
            <div class="project-modal-overlay">
                <div class="project-modal">
                    <div class="modal-header">
                        <h3>${project.title}</h3>
                        <button class="modal-close">&times;</button>
                    </div>
                    <div class="modal-content">
                        <p>${project.description}</p>
                        
                        ${project.technologies ? `
                        <div class="modal-section">
                            <h4>Technologies Used</h4>
                            <div class="technologies-list">
                                ${project.technologies.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
                            </div>
                        </div>
                        ` : ''}
                        
                        ${project.features ? `
                        <div class="modal-section">
                            <h4>Key Features</h4>
                            <ul class="features-list">
                                ${project.features.map(feature => `<li>${feature}</li>`).join('')}
                            </ul>
                        </div>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
        
        // Add modal to DOM
        document.body.insertAdjacentHTML('beforeend', modalHTML);
        
        // Add styles for modal
        const modalStyles = document.createElement('style');
        modalStyles.textContent = `
            .project-modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.7);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 9999;
                animation: fadeIn 0.3s ease;
            }
            
            .project-modal {
                background-color: white;
                border-radius: 8px;
                width: 90%;
                max-width: 700px;
                max-height: 90vh;
                overflow-y: auto;
                animation: slideUp 0.3s ease;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            }
            
            .modal-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                padding: 1.5rem;
                border-bottom: 1px solid #eee;
            }
            
            .modal-header h3 {
                margin: 0;
                color: var(--primary-color);
            }
            
            .modal-close {
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: var(--gray-color);
                transition: var(--transition);
                line-height: 1;
            }
            
            .modal-close:hover {
                color: var(--dark-color);
            }
            
            .modal-content {
                padding: 1.5rem;
            }
            
            .modal-section {
                margin-bottom: 1.5rem;
            }
            
            .modal-section h4 {
                color: var(--secondary-color);
                margin-bottom: 0.8rem;
                font-size: 1.2rem;
            }
            
            .technologies-list {
                display: flex;
                flex-wrap: wrap;
                gap: 0.5rem;
            }
            
            .tech-tag {
                background-color: #e9ecef;
                padding: 0.4rem 0.8rem;
                border-radius: 4px;
                font-size: 0.9rem;
            }
            
            .features-list {
                padding-left: 1.5rem;
            }
            
            .features-list li {
                margin-bottom: 0.5rem;
            }
            
            .project-links {
                display: flex;
                gap: 1rem;
                flex-wrap: wrap;
            }
            
            .btn-github {
                background-color: #333;
            }
            
            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
            
            @keyframes slideUp {
                from {
                    opacity: 0;
                    transform: translateY(50px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
            
            @media (max-width: 576px) {
                .project-links {
                    flex-direction: column;
                }
            }
        `;
        
        document.head.appendChild(modalStyles);
        
        // Add event listener to close button
        const closeButton = document.querySelector('.modal-close');
        const overlay = document.querySelector('.project-modal-overlay');
        
        closeButton.addEventListener('click', closeModal);
        overlay.addEventListener('click', function(e) {
            if (e.target === overlay) {
                closeModal();
            }
        });
        
        // Close modal with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
        
        function closeModal() {
            const modal = document.querySelector('.project-modal-overlay');
            if (modal) {
                modal.style.opacity = '0';
                setTimeout(() => {
                    modal.remove();
                    // Also remove the style element we added
                    const modalStyle = document.querySelector('style:last-of-type');
                    if (modalStyle && modalStyle.textContent.includes('project-modal-overlay')) {
                        modalStyle.remove();
                    }
                }, 300);
            }
        }
    }
});