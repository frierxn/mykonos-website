// contact-db.js - Firebase Database Functions

// Show toast notification
function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast show ${isError ? 'error' : 'success'}`;
    setTimeout(() => {
        toast.className = 'toast';
    }, 4000);
}

// Submit Contact Form
document.getElementById('contactForm')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    const subject = document.getElementById('contactSubject').value.trim();
    const message = document.getElementById('contactMessage').value.trim();
    
    if (!name || !email || !subject || !message) {
        showToast('Please fill in all fields', true);
        return;
    }
    
    const submitBtn = document.getElementById('contactSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    
    try {
        await db.collection('contacts').add({
            name: name,
            email: email,
            subject: subject,
            message: message,
            timestamp: firebase.firestore.FieldValue.serverTimestamp(),
            status: 'unread'
        });
        
        showToast('Message sent successfully! We\'ll get back to you soon.');
        document.getElementById('contactForm').reset();
        
    } catch (error) {
        console.error('Error:', error);
        showToast('Something went wrong. Please try again.', true);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});

// Submit Newsletter
document.getElementById('newsletterSubmitBtn')?.addEventListener('click', async () => {
    const emailInput = document.getElementById('newsletterEmail');
    const email = emailInput.value.trim();
    
    if (!email) {
        showToast('Please enter your email address', true);
        return;
    }
    
    if (!email.includes('@') || !email.includes('.')) {
        showToast('Please enter a valid email address', true);
        return;
    }
    
    const submitBtn = document.getElementById('newsletterSubmitBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Subscribing...';
    
    try {
        const existing = await db.collection('newsletters')
            .where('email', '==', email)
            .get();
        
        if (!existing.empty) {
            showToast('This email is already subscribed!', true);
            submitBtn.disabled = false;
            submitBtn.textContent = 'Submit';
            return;
        }
        
        await db.collection('newsletters').add({
            email: email,
            subscribedAt: firebase.firestore.FieldValue.serverTimestamp(),
            active: true
        });
        
        showToast('Successfully subscribed! Thank you.');
        emailInput.value = '';
        
    } catch (error) {
        console.error('Error:', error);
        showToast('Something went wrong. Please try again.', true);
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Submit';
    }
});