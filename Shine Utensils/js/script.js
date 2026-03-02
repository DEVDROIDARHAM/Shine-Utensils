function submitFeedback(event) {
    event.preventDefault();
    
    var fullName = document.getElementById('fullName').value;
    var email = document.getElementById('email').value;
    var product = document.getElementById('product').value;
    var feedback = document.getElementById('feedback').value;
    var productRating = document.querySelector('input[name="productRating"]:checked');
    var serviceRating = document.querySelector('input[name="serviceRating"]:checked');
    
    if (!fullName.trim()) {
        showError('Please enter your full name');
        return false;
    }
    if (!email.trim()) {
        showError('Please enter your email address');
        return false;
    }
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return false;
    }
    if (!product) {
        showError('Please select a product');
        return false;
    }
    if (!productRating) {
        showError('Please rate the product quality');
        return false;
    }
    if (!serviceRating) {
        showError('Please rate the service quality');
        return false;
    }
    if (!feedback.trim()) {
        showError('Please enter your feedback');
        return false;
    }
    if (feedback.length < 20) {
        showError('Feedback must be at least 20 characters long');
        return false;
    }
    
    saveFeedback(fullName, email, product, productRating.value, serviceRating.value, feedback);
    return false;
}

function isValidEmail(email) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
}

function showError(message) {
    var errorDiv = document.getElementById('errorMessage');
    var errorText = document.getElementById('errorText');
    errorText.textContent = message;
    errorDiv.style.display = 'block';
}

function saveFeedback(name, email, product, productRating, serviceRating, feedback) {
    var feedbackData = {
        name: name,
        email: email,
        product: product,
        productRating: productRating,
        serviceRating: serviceRating,
        feedback: feedback,
        date: new Date().toLocaleString()
    };
    
    var allFeedbacks = localStorage.getItem('allFeedbacks');
    var feedbacksArray = allFeedbacks ? JSON.parse(allFeedbacks) : [];
    
    feedbacksArray.push(feedbackData);
    localStorage.setItem('allFeedbacks', JSON.stringify(feedbacksArray));
    
    showSuccessMessage();
    document.getElementById('feedbackForm').reset();
}

function showSuccessMessage() {
    var successDiv = document.getElementById('successMessage');
    successDiv.style.display = 'block';
    
    setTimeout(function() {
        successDiv.style.display = 'none';
    }, 5000);
    
    successDiv.scrollIntoView({ behavior: 'smooth' });
}

function populateProductDropdown() {
    var productSelect = document.getElementById('product');
    if (!productSelect) return;
    
    while (productSelect.options.length > 2) {
        productSelect.remove(1);
    }
    
    if (typeof productsData !== 'undefined') {
        productsData.forEach(function(product) {
            var option = document.createElement('option');
            option.value = product.name;
            option.textContent = product.name;
            productSelect.insertBefore(option, productSelect.options[productSelect.options.length - 1]);
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    setActiveNavLink();
    initializeComparison();
    populateProductDropdown();
    displayTodayOffer();
});

function setActiveNavLink() {
    var currentPage = window.location.pathname.split('/').pop();
    if (currentPage === '') currentPage = 'index.html';
    
    document.querySelectorAll('.nav-link').forEach(function(link) {
        link.classList.remove('active');
        var href = link.getAttribute('href');
        if (href === currentPage || href.includes(currentPage)) {
            link.classList.add('active');
        }
    });
}

function initializeComparison() {
    if (document.getElementById('frying-pans-comparison')) {
        showComparison('frying-pans');
    }
}

function showComparison(type) {
    document.querySelectorAll('.comparison-table-container').forEach(function(comp) {
        comp.style.display = 'none';
    });
    
    var comparisonId = type + '-comparison';
    var comparisonEl = document.getElementById(comparisonId);
    if (comparisonEl) {
        comparisonEl.style.display = 'block';
        document.querySelector('.comparison-section').scrollIntoView({ behavior: 'smooth' });
    }
}

document.addEventListener('click', function(e) {
    if (e.target.tagName === 'A' && e.target.getAttribute('href').startsWith('#')) {
        e.preventDefault();
        var targetId = e.target.getAttribute('href').substring(1);
        var targetElement = document.getElementById(targetId);
        if (targetElement) {
            targetElement.scrollIntoView({ behavior: 'smooth' });
        }
    }
});

function displayTodayOffer() {
    var todayEl = document.getElementById('todayOffer');
    if (!todayEl) return;
    
    var days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    var today = new Date().getDay();
    var todayName = days[today];
    
    var offers = {
        'Monday': '10% OFF on All Products',
        'Tuesday': '5% OFF on Cookware Only',
        'Wednesday': '15% OFF on Selected Items',
        'Thursday': '10% OFF on Premium Products',
        'Friday': '20% OFF on Utensil Sets & Knives',
        'Saturday': 'Free Delivery on Orders Above PKR 3,000',
        'Sunday': '2x Points on Loyalty Card'
    };
    
    todayEl.innerHTML = '<strong>' + todayName + ' Special:</strong> ' + offers[todayName];
}

displayTodayOffer();