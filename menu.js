document.addEventListener('DOMContentLoaded', () => {
    // عناصر DOM
    const menuItemsContainer = document.getElementById('menuItems');
    const searchInput = document.getElementById('searchInput');
    const storeName = localStorage.getItem('storeName') || 'مطعمي';
    document.getElementById('storeName').textContent = storeName;

    // جلب المنتجات من localStorage
    let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];

    // عرض المنتجات
    function renderMenuItems(items) {
        menuItemsContainer.innerHTML = '';
        items.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'menu-item';
            itemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="menu-item-info">
                    <h3>${item.name}</h3>
                    <p>${item.description}</p>
                    <div class="menu-item-price">${item.price} ريال</div>
                    <div class="menu-item-category">الفئة: ${item.category}</div>
                </div>
            `;
            menuItemsContainer.appendChild(itemElement);
        });
    }

    const categoryFilter = document.getElementById('categoryFilter');

    function filterItems() {
        const searchTerm = searchInput.value.toLowerCase();
        const selectedCategory = categoryFilter.value;
        
        const filteredItems = menuItems.filter(item => {
            const matchesSearch = item.name.toLowerCase().includes(searchTerm) ||
                                item.description.toLowerCase().includes(searchTerm);
            const matchesCategory = !selectedCategory || item.category === selectedCategory;
            return matchesSearch && matchesCategory;
        });
        
        renderMenuItems(filteredItems);
    }

    categoryFilter.addEventListener('change', filterItems);
    searchInput.addEventListener('input', filterItems);

    // Load logo
    function loadLogo() {
        const logoContainer = document.getElementById('logoContainer');
        const savedLogo = localStorage.getItem('storeLogo');
        if (savedLogo) {
            logoContainer.innerHTML = `<img src="${savedLogo}" alt="شعار المتجر">`;
        } else {
            // Default logo SVG
            logoContainer.innerHTML = `<svg class="default-logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
                <circle cx="50" cy="50" r="45" fill="#2c3e50"/>
                <path d="M30 40 C30 30, 70 30, 70 40 S80 60, 50 70 S20 50, 30 40" fill="#e74c3c"/>
                <circle cx="50" cy="45" r="5" fill="#fff"/>
            </svg>`;
        }
    }

    loadLogo();

    // إضافة روابط التواصل الاجتماعي
    const socialLinksContainer = document.getElementById('socialLinks');
    const socialLinks = JSON.parse(localStorage.getItem('socialLinks')) || [];

    function renderSocialLinks() {
        socialLinksContainer.innerHTML = '';
        socialLinks.forEach(link => {
            const a = document.createElement('a');
            a.href = link.url;
            a.target = '_blank';
            a.className = 'social-link';
            a.innerHTML = `<i class="fab fa-${link.type}"></i>`;
            socialLinksContainer.appendChild(a);
        });
    }

    renderMenuItems(menuItems);
    renderSocialLinks();
});