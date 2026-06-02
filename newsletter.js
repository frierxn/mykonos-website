// newsletter.js - Newsletter functionality for all pages

// Show toast notification
function showToast(message, isError = false) {
    let toast = document.getElementById('toast');
    
    // Create toast if it doesn't exist
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
        
        // Add toast styles if not present
        if (!document.querySelector('#toast-styles')) {
            const style = document.createElement('style');
            style.id = 'toast-styles';
            style.textContent = `
                .toast {
                    visibility: hidden;
                    min-width: 300px;
                    background-color: #1a5a7e;
                    color: white;
                    text-align: center;
                    border-radius: 50px;
                    padding: 16px 24px;
                    position: fixed;
                    bottom: 30px;
                    left: 50%;
                    transform: translateX(-50%);
                    z-index: 9999;
                    font-size: 0.9rem;
                    font-weight: 500;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                    opacity: 0;
                    transition: opacity 0.3s, visibility 0.3s;
                }
                .toast.show {
                    visibility: visible;
                    opacity: 1;
                }
                .toast.error {
                    background-color: #dc3545;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    toast.textContent = message;
    toast.className = `toast show ${isError ? 'error' : ''}`;
    setTimeout(() => {
        toast.className = 'toast';
    }, 4000);
}

// Function to handle newsletter subscription
async function subscribeNewsletter(email, buttonElement) {
    if (!email) {
        showToast('Please enter your email address', true);
        return false;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        showToast('Please enter a valid email address', true);
        return false;
    }
    
    const originalText = buttonElement.textContent;
    buttonElement.disabled = true;
    buttonElement.textContent = 'Subscribing...';
    
    try {
        // Check if email already exists
        const existing = await db.collection('newsletters')
            .where('email', '==', email)
            .get();
        
        if (!existing.empty) {
            showToast('This email is already subscribed!', true);
            buttonElement.disabled = false;
            buttonElement.textContent = originalText;
            return false;
        }
        
        // Save to Firestore
        await db.collection('newsletters').add({
            email: email,
            subscribedAt: firebase.firestore.FieldValue.serverTimestamp(),
            active: true
        });
        
        showToast('Successfully subscribed! Thank you.');
        return true;
        
    } catch (error) {
        console.error('Error:', error);
        showToast('Something went wrong. Please try again.', true);
        return false;
    } finally {
        buttonElement.disabled = false;
        buttonElement.textContent = originalText;
    }
}

// Attach newsletter functionality to all newsletter buttons
document.addEventListener('DOMContentLoaded', function() {
    // Find all newsletter submit buttons
    const newsletterButtons = document.querySelectorAll('.input-small button, #newsletterSubmitBtn');
    
    newsletterButtons.forEach(button => {
        // Remove existing listeners to avoid duplicates
        const newButton = button.cloneNode(true);
        button.parentNode.replaceChild(newButton, button);
        
        newButton.addEventListener('click', async function(e) {
            e.preventDefault();
            // Find the email input in the same container
            const container = this.closest('.input-small, .newsletter-mini');
            const emailInput = container ? container.querySelector('input[type="email"]') : document.getElementById('newsletterEmail');
            
            if (emailInput) {
                const email = emailInput.value.trim();
                const success = await subscribeNewsletter(email, this);
                if (success) {
                    emailInput.value = '';
                }
            }
        });
    });
});