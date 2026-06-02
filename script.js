// Sticky navbar effect
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Product Data for Modal
const products = {
    dreamscape: {
        name: "Dreamscape",
        sub: "Extrait de Parfum",
        image: "image3.png",
        description: "A mesmerizing journey through ethereal notes of lavender, vanilla orchid, and amber. Dreamscape transports you to a world of serene luxury where time stands still. Perfect for those who seek tranquility in every spritz.",
        family: "Aromatic Fougère"
    },
    aphrodite: {
        name: "APHRODITE",
        sub: "Extrait de Parfum",
        image: "parfum2.png",
        description: "Inspired by the goddess of love, this enchanting blend features rose petals, jasmine, and a hint of creamy sandalwood. APHRODITE captures the essence of timeless romance and feminine power.",
        family: "Floral Oriental"
    },
    mykonos: {
        name: "MYKONOS",
        sub: "Eau de Parfum",
        image: "parfum3.png",
        description: "The signature scent of the brand. A fresh Mediterranean blend of sea salt, bergamot, and white musk. MYKONOS embodies the spirit of the Greek islands - bright, breezy, and unforgettable.",
        family: "Citrus Aquatic"
    },
    berry: {
        name: "Berry Caramel Pancake",
        sub: "Eau de Parfum",
        image: "parfum4.png",
        description: "A gourmand delight featuring juicy blackberries, sweet caramel, and warm vanilla. This playful scent evokes cozy Sunday mornings and indulgent treats. Sweet, but never cloying.",
        family: "Gourmand Fruity"
    },
    black: {
        name: "Black",
        sub: "Extrait de Parfum",
        image: "parfum5.png",
        description: "Bold and mysterious. Dark leather, smoky incense, and black pepper create an intense, seductive aura. BLACK is for the night owl who commands attention without saying a word.",
        family: "Woody Spicy"
    },
    bonfire: {
        name: "BONFIRE",
        sub: "Extrait de Parfum",
        image: "parfum6.png",
        description: "Warm your soul with notes of cedarwood, smoky guaiac wood, and a touch of sweet benzoin. BONFIRE captures the magic of gathering around the fire under a starlit sky.",
        family: "Woody Smoky"
    }
};

// Initialize modal functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get modal elements
    const modal = document.getElementById('productModal');
    
    // If modal doesn't exist on this page, exit
    if (!modal) return;
    
    const modalTitle = document.getElementById('modalTitle');
    const modalSub = document.getElementById('modalSub');
    const modalImage = document.getElementById('modalImage');
    const modalDescription = document.getElementById('modalDescription');
    const modalFamily = document.getElementById('modalFamily');
    
    // Get all product cards
    const productCards = document.querySelectorAll('.product-card');
    
    // Function to open modal
    function openModal(productId) {
        const product = products[productId];
        if (product) {
            modalTitle.textContent = product.name;
            modalSub.textContent = product.sub;
            modalImage.src = product.image;
            modalDescription.textContent = product.description;
            modalFamily.textContent = product.family;
            modal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Function to close modal
    function closeModal() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
    
    // Add click event to each product card
    productCards.forEach(card => {
        card.addEventListener('click', (e) => {
            const productId = card.getAttribute('data-product');
            if (productId && products[productId]) {
                openModal(productId);
            }
        });
    });
    
    // Close modal when clicking X
    const closeModalBtn = document.querySelector('.close-modal');
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking Close button
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }
    
    // Close modal when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });
    
    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.style.display === 'flex') {
            closeModal();
        }
    });
});