document.addEventListener('DOMContentLoaded', () => {
    const ADMIN_PASSWORD = '1234';
    let menuItems = JSON.parse(localStorage.getItem('menuItems')) || [];
    let storeName = localStorage.getItem('storeName') || 'مطعمي';

    // إظهار نموذج تسجيل الدخول دائماً
    const loginPanel = document.getElementById('loginPanel');
    const adminPanel = document.getElementById('adminPanel');
    loginPanel.style.display = 'block';
    adminPanel.style.display = 'none';

    // نموذج تسجيل الدخول
    document.getElementById('loginForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const password = document.getElementById('passwordInput').value;
        
        if (password === ADMIN_PASSWORD) {
            showAdminPanel();
        } else {
            alert('كلمة المرور غير صحيحة');
        }
    });

    function showAdminPanel() {
        loginPanel.style.display = 'none';
        adminPanel.style.display = 'block';
        document.getElementById('storeName').textContent = storeName;
        renderMenuItems(menuItems);
    }

    // إضافة منتج جديد
    document.getElementById('addItemForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('itemName').value;
        const price = document.getElementById('itemPrice').value;
        const category = document.getElementById('itemCategory').value;
        const description = document.getElementById('itemDescription').value;
        const imageFile = document.getElementById('itemImage').files[0];

        if (imageFile) {
            const reader = new FileReader();
            reader.onload = function(e) {
                const item = {
                    id: Date.now(),
                    name,
                    price,
                    category,
                    description,
                    image: e.target.result
                };
                menuItems.push(item);
                localStorage.setItem('menuItems', JSON.stringify(menuItems));
                renderMenuItems(menuItems);
                document.getElementById('addItemForm').reset();
            };
            reader.readAsDataURL(imageFile);
        }
    });

    // كل النوافذ المنبثقة
    const modals = document.querySelectorAll('.modal');

    // إغلاق النوافذ المنبثقة عند النقر خارجها
    window.addEventListener('click', (e) => {
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // تغيير اسم المتجر
    document.getElementById('editNameBtn').addEventListener('click', () => {
        const editNameModal = document.getElementById('editNameModal');
        editNameModal.style.display = 'block';
        document.getElementById('newStoreName').value = storeName;
    });

    document.getElementById('saveNameBtn').addEventListener('click', () => {
        const newName = document.getElementById('newStoreName').value.trim();
        if (newName) {
            storeName = newName;
            document.getElementById('storeName').textContent = storeName;
            localStorage.setItem('storeName', storeName);
            document.getElementById('editNameModal').style.display = 'none';
        }
    });

    document.getElementById('cancelNameBtn').addEventListener('click', () => {
        document.getElementById('editNameModal').style.display = 'none';
    });

    // إدارة روابط التواصل الاجتماعي
    const manageSocialBtn = document.createElement('button');
    manageSocialBtn.className = 'manage-social-btn';
    manageSocialBtn.innerHTML = '<i class="fas fa-share-alt"></i> إدارة روابط التواصل الاجتماعي';
    document.querySelector('.admin-panel').appendChild(manageSocialBtn);

    manageSocialBtn.addEventListener('click', () => {
        document.getElementById('socialLinksModal').style.display = 'block';
        renderSocialLinks();
    });

    document.getElementById('closeSocialModal').addEventListener('click', () => {
        document.getElementById('socialLinksModal').style.display = 'none';
    });

    // إغلاق جميع النوافذ المنبثقة عند الضغط على زر الإغلاق
    const closeButtons = document.querySelectorAll('[id$="Btn"]');
    closeButtons.forEach(button => {
        if (button.id.startsWith('cancel') || button.id.startsWith('close')) {
            button.addEventListener('click', () => {
                modals.forEach(modal => {
                    modal.style.display = 'none';
                });
            });
        }
    });

    // تعديل منتج
    let currentEditingId = null;
    const editItemModal = document.getElementById('editItemModal');
    const editItemForm = document.getElementById('editItemForm');
    window.editItem = function(id) {
        currentEditingId = id;
        const item = menuItems.find(item => item.id === id);
        if (item) {
            document.getElementById('editItemId').value = item.id;
            document.getElementById('editItemName').value = item.name;
            document.getElementById('editItemPrice').value = item.price;
            document.getElementById('editItemCategory').value = item.category;
            document.getElementById('editItemDescription').value = item.description;
            editItemModal.style.display = 'block';
        }
    };

    editItemForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const imageFile = document.getElementById('editItemImage').files[0];
        
        const updateItem = () => {
            const itemIndex = menuItems.findIndex(item => item.id === currentEditingId);
            if (itemIndex !== -1) {
                menuItems[itemIndex] = {
                    ...menuItems[itemIndex],
                    name: document.getElementById('editItemName').value,
                    price: document.getElementById('editItemPrice').value,
                    category: document.getElementById('editItemCategory').value,
                    description: document.getElementById('editItemDescription').value,
                    image: imageFile ? reader.result : menuItems[itemIndex].image
                };
                localStorage.setItem('menuItems', JSON.stringify(menuItems));
                renderMenuItems(menuItems);
                editItemModal.style.display = 'none';
            }
        };

        if (imageFile) {
            const reader = new FileReader();
            reader.onload = updateItem;
            reader.readAsDataURL(imageFile);
        } else {
            updateItem();
        }
    });

    document.getElementById('cancelEditBtn').addEventListener('click', () => {
        editItemModal.style.display = 'none';
    });

    // إدارة روابط التواصل الاجتماعي
    let socialLinks = JSON.parse(localStorage.getItem('socialLinks')) || [];
    addSocialForm = document.getElementById('addSocialForm');
    const currentSocialLinks = document.getElementById('currentSocialLinks');

    addSocialForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const type = document.getElementById('socialType').value;
        const url = document.getElementById('socialUrl').value;
        
        socialLinks.push({ type, url });
        localStorage.setItem('socialLinks', JSON.stringify(socialLinks));
        renderSocialLinks();
        addSocialForm.reset();
    });

    function renderSocialLinks() {
        currentSocialLinks.innerHTML = '';
        socialLinks.forEach((link, index) => {
            const div = document.createElement('div');
            div.className = 'social-item';
            div.innerHTML = `
                <span><i class="fab fa-${link.type}"></i> ${link.url}</span>
                <button onclick="deleteSocialLink(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            `;
            currentSocialLinks.appendChild(div);
        });
    }

    window.deleteSocialLink = function(index) {
        if (confirm('هل أنت متأكد من حذف هذا الرابط؟')) {
            socialLinks.splice(index, 1);
            localStorage.setItem('socialLinks', JSON.stringify(socialLinks));
            renderSocialLinks();
        }
    };

    // Default logo SVG
    const defaultLogoSvg = `<svg class="default-logo" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill="#2c3e50"/>
        <path d="M30 40 C30 30, 70 30, 70 40 S80 60, 50 70 S20 50, 30 40" fill="#e74c3c"/>
        <circle cx="50" cy="45" r="5" fill="#fff"/>
    </svg>`;

    // Load logo from localStorage or use default
    function loadLogo() {
        const logoContainer = document.getElementById('logoContainer');
        const savedLogo = localStorage.getItem('storeLogo');
        if (savedLogo) {
            logoContainer.innerHTML = `<img src="${savedLogo}" alt="شعار المتجر">`;
        } else {
            logoContainer.innerHTML = defaultLogoSvg;
        }
    }

    loadLogo();

    // Logo editing functionality
    const editLogoModal = document.getElementById('editLogoModal');
    const editLogoBtn = document.getElementById('editLogoBtn');
    const saveLogoBtn = document.getElementById('saveLogoBtn');
    const cancelLogoBtn = document.getElementById('cancelLogoBtn');
    const newLogoInput = document.getElementById('newLogo');

    editLogoBtn.addEventListener('click', () => {
        editLogoModal.style.display = 'block';
    });

    saveLogoBtn.addEventListener('click', () => {
        const file = newLogoInput.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                localStorage.setItem('storeLogo', e.target.result);
                loadLogo();
                editLogoModal.style.display = 'none';
                newLogoInput.value = '';
            };
            reader.readAsDataURL(file);
        }
    });

    cancelLogoBtn.addEventListener('click', () => {
        editLogoModal.style.display = 'none';
        newLogoInput.value = '';
    });

    // Add logo modal to the list of modals that close when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target === editLogoModal) {
            editLogoModal.style.display = 'none';
            newLogoInput.value = '';
        }
        modals.forEach(modal => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
    });

    // عرض المنتجات
    function renderMenuItems(items) {
        const menuItemsContainer = document.getElementById('menuItems');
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
                    <div class="menu-item-actions">
                        <button onclick="editItem(${item.id})" class="edit-item-btn">
                            <i class="fas fa-edit"></i> تعديل
                        </button>
                        <button onclick="deleteItem(${item.id})" class="delete-btn">
                            <i class="fas fa-trash"></i> حذف
                        </button>
                    </div>
                </div>
            `;
            menuItemsContainer.appendChild(itemElement);
        });
    }

    // حذف منتج
    window.deleteItem = function(id) {
        if (confirm('هل أنت متأكد من حذف هذا المنتج؟')) {
            menuItems = menuItems.filter(item => item.id !== id);
            localStorage.setItem('menuItems', JSON.stringify(menuItems));
            renderMenuItems(menuItems);
        }
    };
});