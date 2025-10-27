document.addEventListener('DOMContentLoaded', () => {
    // تهيئة المتغيرات
    const menuItems = [];
    let storeName = localStorage.getItem('storeName') || 'مطعمي';
    document.getElementById('storeName').textContent = storeName;

    // عناصر DOM
    const addItemForm = document.getElementById('addItemForm');
    const menuItemsContainer = document.getElementById('menuItems');
    const searchInput = document.getElementById('searchInput');
    const editNameBtn = document.getElementById('editNameBtn');
    const editNameModal = document.getElementById('editNameModal');
    const saveNameBtn = document.getElementById('saveNameBtn');
    const cancelNameBtn = document.getElementById('cancelNameBtn');
    const newStoreNameInput = document.getElementById('newStoreName');

    // إضافة منتج جديد
    addItemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('itemName').value;
        const price = document.getElementById('itemPrice').value;
        const description = document.getElementById('itemDescription').value;
        const imageFile = document.getElementById('itemImage').files[0];

        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const item = {
                    id: Date.now(),
                    name,
                    price,
                    description,
                    image: e.target.result
                };
                menuItems.push(item);
                renderMenuItems(menuItems);
                addItemForm.reset();
            };
            reader.readAsDataURL(imageFile);
        }
    });

    // البحث في المنتجات
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filteredItems = menuItems.filter(item => 
            item.name.toLowerCase().includes(searchTerm) ||
            item.description.toLowerCase().includes(searchTerm)
        );
        renderMenuItems(filteredItems);
    });

    // تغيير اسم المتجر
    editNameBtn.addEventListener('click', () => {
        editNameModal.style.display = 'block';
        newStoreNameInput.value = storeName;
    });

    saveNameBtn.addEventListener('click', () => {
        const newName = newStoreNameInput.value.trim();
        if (newName) {
            storeName = newName;
            document.getElementById('storeName').textContent = storeName;
            localStorage.setItem('storeName', storeName);
            editNameModal.style.display = 'none';
        }
    });

    cancelNameBtn.addEventListener('click', () => {
        editNameModal.style.display = 'none';
    });

    // إغلاق Modal عند النقر خارجه
    window.addEventListener('click', (e) => {
        if (e.target === editNameModal) {
            editNameModal.style.display = 'none';
        }
    });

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
                </div>
            `;
            menuItemsContainer.appendChild(itemElement);
        });
    }
});