var currentCategory = 'all';

function filterByCategory(category) {
    currentCategory = category;
    var cards = document.querySelectorAll('[data-category]');
    
    cards.forEach(function(card) {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
    updateProductCount();
}

function filterProducts() {
    var searchTerm = document.getElementById('searchInput').value.toLowerCase();
    var cards = document.querySelectorAll('[data-search]');
    var visibleCount = 0;
    
    cards.forEach(function(card) {
        var cat = card.getAttribute('data-category');
        var search = card.getAttribute('data-search');
        var matchesSearch = search.includes(searchTerm);
        var matchesCategory = currentCategory === 'all' || cat === currentCategory;
        
        if (matchesSearch && matchesCategory) {
            card.style.display = 'block';
            visibleCount++;
        } else {
            card.style.display = 'none';
        }
    });
    updateProductCount();
}

function updateProductCount() {
    var cards = document.querySelectorAll('[data-category]');
    var visibleCards = Array.from(cards).filter(function(c) { return c.style.display !== 'none'; });
    var countElement = document.getElementById('productCount');
    
    if (visibleCards.length === cards.length) {
        countElement.textContent = 'Showing all ' + cards.length + ' premium kitchen products';
    } else {
        countElement.textContent = 'Showing ' + visibleCards.length + ' out of ' + cards.length + ' products';
    }
}

function addToCart(productId) {
    var product = productsData.find(function(p) { return p.id === productId; });
    if (product) {
        alert('✅ Added to Cart:\n' + product.name + '\nPKR ' + product.price);
    }
}

function showProductDetails(productId, event) {
    var product = productsData.find(function(p) { return p.id === productId; });
    if (!product) return;
    
    var cardImageSrc = '';
    if (event && event.currentTarget) {
        var img = event.currentTarget.querySelector('.product-image');
        if (img && img.src) cardImageSrc = img.src;
    }
    var modalImg = document.getElementById('modalProductImage');
    modalImg.src = cardImageSrc || product.image || '';
    modalImg.alt = product.name;
    document.getElementById('modalProductName').textContent = product.name;
    document.getElementById('modalProductCategory').textContent = product.category;
    document.getElementById('modalProductQuality').innerHTML = '<span class="badge bg-warning">' + product.quality + '</span>';
    document.getElementById('modalProductPrice').textContent = 'PKR ' + product.price;
    document.getElementById('modalProductRating').textContent = product.rating;
    document.getElementById('modalProductDescription').textContent = product.description;
    
    var specsHTML = '<table class="specs-table">';
    specsHTML += '<tr><td><strong>Material:</strong></td><td>' + (product.material || 'N/A') + '</td></tr>';
    specsHTML += '<tr><td><strong>Weight:</strong></td><td>' + (product.weight || 'N/A') + '</td></tr>';
    specsHTML += '<tr><td><strong>Warranty:</strong></td><td>' + (product.warranty || 'N/A') + '</td></tr>';
    specsHTML += '<tr><td><strong>Best For:</strong></td><td>' + (product.bestFor || 'N/A') + '</td></tr>';
    if (product.diameter) specsHTML += '<tr><td><strong>Diameter:</strong></td><td>' + product.diameter + '</td></tr>';
    if (product.capacity) specsHTML += '<tr><td><strong>Capacity:</strong></td><td>' + product.capacity + '</td></tr>';
    if (product.length) specsHTML += '<tr><td><strong>Length:</strong></td><td>' + product.length + '</td></tr>';
    if (product.pieces) specsHTML += '<tr><td><strong>Pieces:</strong></td><td>' + product.pieces + '</td></tr>';
    specsHTML += '</table>';
    document.getElementById('modalProductSpecs').innerHTML = specsHTML;
    
    document.getElementById('modalAddToCart').onclick = function() {
        addToCart(productId);
        bootstrap.Modal.getInstance(document.getElementById('productModal')).hide();
    };
    
    new bootstrap.Modal(document.getElementById('productModal')).show();
}