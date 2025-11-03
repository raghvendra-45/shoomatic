// Professional Color Management System for Admin Dashboard
class ColorManager {
    constructor() {
        this.colorIndex = 0;
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        console.log('Initializing event listeners...');
        
        // Add color button
        const addColorBtn = document.getElementById('add-color-btn');
        console.log('Found add color button:', addColorBtn);
        
        if (addColorBtn) {
            console.log('Adding click listener to add color button');
            addColorBtn.addEventListener('click', (e) => {
                console.log('Add color button clicked!');
                e.preventDefault();
                e.stopPropagation();
                this.addNewColor();
            });
        } else {
            console.error('Add color button not found!');
        }

        // Initialize existing color items
        this.initializeExistingColors();
        
        // Close dropdowns when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.custom-color-dropdown')) {
                this.closeAllDropdowns();
            }
        });
    }

    initializeExistingColors() {
        const colorItems = document.querySelectorAll('.color-item');
        colorItems.forEach((item, index) => {
            this.setupColorItem(item, index);
        });
    }

    setupColorItem(colorItem, index) {
        const colorDropdown = colorItem.querySelector('.custom-color-dropdown');
        const dropdownTrigger = colorItem.querySelector('.color-dropdown-trigger');
        const colorOptions = colorItem.querySelectorAll('.color-option');
        const customColorPicker = colorItem.querySelector('.custom-color-picker');
        const imageInput = colorItem.querySelector('.color-image-input');
        const imageUploadArea = colorItem.querySelector('.image-upload-area');
        const previewImage = colorItem.querySelector('.color-preview-image');
        const removeBtn = colorItem.querySelector('.remove-color');
        const stockInput = colorItem.querySelector('.stock-input');

        // Dropdown toggle
        if (dropdownTrigger) {
            dropdownTrigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleDropdown(colorDropdown);
            });
        }

        // Color option selection
        colorOptions.forEach(option => {
            option.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.selectColorOption(option, colorDropdown, customColorPicker);
            });
        });

        // Custom color picker
        if (customColorPicker) {
            customColorPicker.addEventListener('change', (e) => {
                this.handleCustomColor(e.target.value, colorDropdown);
            });
        }

        // Image upload handling
        if (imageInput) {
            imageInput.addEventListener('change', (e) => {
                this.handleImageUpload(e.target, previewImage, imageUploadArea);
            });
        }

        // Remove color functionality
        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.removeColor(colorItem);
            });
        }

        // Show remove button if not the first item
        if (index > 0 && removeBtn) {
            removeBtn.style.display = 'block';
        }
    }

    toggleDropdown(dropdown) {
        // Close all other dropdowns
        this.closeAllDropdowns();
        
        // Toggle current dropdown
        dropdown.classList.toggle('active');
    }

    closeAllDropdowns() {
        const allDropdowns = document.querySelectorAll('.custom-color-dropdown');
        allDropdowns.forEach(dropdown => {
            dropdown.classList.remove('active');
        });
    }

    selectColorOption(option, dropdown, customColorPicker) {
        const value = option.getAttribute('data-value');
        const hex = option.getAttribute('data-hex');
        const colorName = option.querySelector('span').textContent;
        const colorDot = option.querySelector('.color-dot').cloneNode(true);
        
        // Update selected display
        const selectedColor = dropdown.querySelector('.selected-color');
        const selectedDot = selectedColor.querySelector('.color-dot');
        const selectedName = selectedColor.querySelector('.color-name');
        
        if (value === 'custom') {
            // Trigger custom color picker
            customColorPicker.click();
        } else {
            // Update display
            selectedDot.style.background = colorDot.style.background;
            selectedDot.style.border = colorDot.style.border || '1px solid rgba(0, 0, 0, 0.1)';
            selectedName.textContent = colorName;
            
            // Store selected value
            dropdown.setAttribute('data-selected', value);
            dropdown.setAttribute('data-hex', hex);
            
            // Close dropdown
            dropdown.classList.remove('active');
        }
    }

    handleCustomColor(colorValue, dropdown) {
        const selectedColor = dropdown.querySelector('.selected-color');
        const selectedDot = selectedColor.querySelector('.color-dot');
        const selectedName = selectedColor.querySelector('.color-name');
        
        // Update display
        selectedDot.style.background = colorValue;
        selectedDot.style.border = '1px solid rgba(0, 0, 0, 0.1)';
        selectedName.textContent = 'Custom Color';
        
        // Store selected value
        dropdown.setAttribute('data-selected', 'custom');
        dropdown.setAttribute('data-hex', colorValue);
        
        // Close dropdown
        dropdown.classList.remove('active');
    }

    handleColorSelection(selectElement, colorPreview, customColorPicker) {
        const selectedOption = selectElement.options[selectElement.selectedIndex];
        const colorValue = selectedOption.value;
        const hexValue = selectedOption.getAttribute('data-hex');

        if (colorValue === 'custom') {
            // Show custom color picker
            customColorPicker.style.display = 'block';
            customColorPicker.click();
        } else {
            // Hide custom color picker
            customColorPicker.style.display = 'none';
            
            if (hexValue) {
                this.updateColorPreview(colorPreview, hexValue);
            } else {
                this.resetColorPreview(colorPreview);
            }
        }
    }

    updateColorPreview(colorPreview, colorValue) {
        if (colorPreview) {
            colorPreview.style.backgroundColor = colorValue;
            colorPreview.classList.add('has-color');
            
            // Handle white color visibility
            if (colorValue.toLowerCase() === '#ffffff' || colorValue.toLowerCase() === 'white') {
                colorPreview.style.border = '2px solid #ddd';
            } else {
                colorPreview.style.border = '2px solid var(--color-card-border)';
            }
        }
    }

    resetColorPreview(colorPreview) {
        if (colorPreview) {
            colorPreview.style.backgroundColor = '#f0f0f0';
            colorPreview.classList.remove('has-color');
            colorPreview.style.border = '2px solid var(--color-card-border)';
        }
    }

    handleImageUpload(input, previewImage, uploadArea) {
        const file = input.files[0];
        if (file) {
            // Validate file size (5MB limit)
            if (file.size > 5 * 1024 * 1024) {
                this.showNotification('File size must be less than 5MB', 'error');
                input.value = '';
                return;
            }

            // Validate file type
            if (!file.type.startsWith('image/')) {
                this.showNotification('Please select a valid image file', 'error');
                input.value = '';
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                previewImage.src = e.target.result;
                previewImage.style.display = 'block';
                uploadArea.querySelector('.upload-placeholder').style.display = 'none';
            };
            reader.readAsDataURL(file);
        }
    }

    addNewColor() {
        console.log('addNewColor called');
        const container = document.getElementById('color-items-container');
        console.log('Container found:', container);
        
        if (!container) {
            console.error('Color items container not found');
            return;
        }
        
        const colorItems = container.querySelectorAll('.color-item');
        const newIndex = colorItems.length;
        console.log('Creating new color item with index:', newIndex);
        
        const newColorItem = this.createColorItem(newIndex);
        container.appendChild(newColorItem);
        console.log('New color item added to container');
        
        // Setup event listeners for the new color item
        this.setupColorItem(newColorItem, newIndex);
        
        // Add smooth animation
        newColorItem.style.opacity = '0';
        newColorItem.style.transform = 'translateY(-20px)';
        
        requestAnimationFrame(() => {
            newColorItem.style.transition = 'all 0.3s ease';
            newColorItem.style.opacity = '1';
            newColorItem.style.transform = 'translateY(0)';
        });
        
        this.showNotification('New color option added!', 'success');
    }

    createColorItem(index) {
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorItem.setAttribute('data-color-index', index);
        
        colorItem.innerHTML = `
            <div class="color-row">
                <div class="color-selection">
                    <label class="color-label">Color</label>
                    <div class="custom-color-dropdown" data-index="${index}">
                        <div class="color-dropdown-trigger">
                            <div class="selected-color">
                                <div class="color-dot" style="background: #f0f0f0;"></div>
                                <span class="color-name">Select Color</span>
                                <i class="dropdown-arrow">▼</i>
                            </div>
                        </div>
                        <div class="color-dropdown-menu">
                            <div class="color-option" data-value="black" data-hex="#000000">
                                <div class="color-dot" style="background: #000000;"></div>
                                <span>Black</span>
                            </div>
                            <div class="color-option" data-value="white" data-hex="#FFFFFF">
                                <div class="color-dot" style="background: #FFFFFF; border: 1px solid #ddd;"></div>
                                <span>White</span>
                            </div>
                            <div class="color-option" data-value="red" data-hex="#FF0000">
                                <div class="color-dot" style="background: #FF0000;"></div>
                                <span>Red</span>
                            </div>
                            <div class="color-option" data-value="blue" data-hex="#0000FF">
                                <div class="color-dot" style="background: #0000FF;"></div>
                                <span>Blue</span>
                            </div>
                            <div class="color-option" data-value="green" data-hex="#008000">
                                <div class="color-dot" style="background: #008000;"></div>
                                <span>Green</span>
                            </div>
                            <div class="color-option" data-value="yellow" data-hex="#FFFF00">
                                <div class="color-dot" style="background: #FFFF00;"></div>
                                <span>Yellow</span>
                            </div>
                            <div class="color-option" data-value="orange" data-hex="#FFA500">
                                <div class="color-dot" style="background: #FFA500;"></div>
                                <span>Orange</span>
                            </div>
                            <div class="color-option" data-value="purple" data-hex="#800080">
                                <div class="color-dot" style="background: #800080;"></div>
                                <span>Purple</span>
                            </div>
                            <div class="color-option" data-value="pink" data-hex="#FFC0CB">
                                <div class="color-dot" style="background: #FFC0CB;"></div>
                                <span>Pink</span>
                            </div>
                            <div class="color-option" data-value="brown" data-hex="#A52A2A">
                                <div class="color-dot" style="background: #A52A2A;"></div>
                                <span>Brown</span>
                            </div>
                            <div class="color-option" data-value="gray" data-hex="#808080">
                                <div class="color-dot" style="background: #808080;"></div>
                                <span>Gray</span>
                            </div>
                            <div class="color-option" data-value="navy" data-hex="#000080">
                                <div class="color-dot" style="background: #000080;"></div>
                                <span>Navy</span>
                            </div>
                            <div class="color-option" data-value="beige" data-hex="#F5F5DC">
                                <div class="color-dot" style="background: #F5F5DC;"></div>
                                <span>Beige</span>
                            </div>
                            <div class="color-option custom-color-trigger" data-value="custom">
                                <div class="color-dot gradient-dot"></div>
                                <span>Custom Color</span>
                            </div>
                        </div>
                        <input type="color" class="custom-color-picker" style="display: none;">
                    </div>
                </div>
                <div class="stock-section">
                    <label class="stock-label">Stock Quantity</label>
                    <input type="number" class="stock-input" min="0" placeholder="0" required>
                </div>
                <div class="image-upload-section">
                    <label class="image-label">Product Image</label>
                    <div class="image-upload-container">
                        <input type="file" class="color-image-input" accept="image/*" style="display: none;">
                        <div class="image-upload-area" onclick="this.previousElementSibling.click()">
                            <div class="upload-placeholder">
                                <div class="upload-icon">📷</div>
                                <span class="upload-text">Click to upload image</span>
                                <span class="upload-hint">JPG, PNG up to 5MB</span>
                            </div>
                            <img class="color-preview-image" style="display: none;" alt="Color preview">
                        </div>
                    </div>
                </div>
                <div class="color-actions">
                    <button type="button" class="btn btn-danger btn-sm remove-color" title="Remove this color">
                        <span>🗑️</span>
                    </button>
                </div>
            </div>
        `;
        
        return colorItem;
    }

    removeColor(colorItem) {
        const colorItems = document.querySelectorAll('.color-item');
        
        // Don't allow removing if it's the only color
        if (colorItems.length <= 1) {
            this.showNotification('At least one color is required', 'warning');
            return;
        }

        // Animate removal
        colorItem.style.transition = 'all 0.3s ease';
        colorItem.style.opacity = '0';
        colorItem.style.transform = 'translateX(-20px)';
        
        setTimeout(() => {
            colorItem.remove();
            this.showNotification('Color removed', 'success');
        }, 300);
    }

    showNotification(message, type = 'info') {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add to page
        document.body.appendChild(notification);
        
        // Position and show
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        // Auto remove after 3 seconds
        setTimeout(() => {
            this.removeNotification(notification);
        }, 3000);
        
        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            this.removeNotification(notification);
        });
    }

    removeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }

    // Get all color data for form submission
    getColorData() {
        const colorItems = document.querySelectorAll('.color-item');
        const colorData = [];
        
        colorItems.forEach((item, index) => {
            const colorDropdown = item.querySelector('.custom-color-dropdown');
            const stockInput = item.querySelector('.stock-input');
            const imageInput = item.querySelector('.color-image-input');
            
            const colorValue = colorDropdown.getAttribute('data-selected');
            const colorHex = colorDropdown.getAttribute('data-hex');
            const stockQuantity = stockInput.value;
            
            if (colorValue && stockQuantity && imageInput.files[0]) {
                colorData.push({
                    name: colorValue,
                    hex: colorHex,
                    stock: parseInt(stockQuantity),
                    image: imageInput.files[0]
                });
            }
        });
        
        return colorData;
    }
}

// Initialize color manager when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing ColorManager...');
    // Check if we're on the admin page
    const addBtn = document.getElementById('add-color-btn');
    console.log('Add button found:', addBtn);
    if (addBtn) {
        window.colorManager = new ColorManager();
        console.log('ColorManager initialized');
    } else {
        console.log('Add button not found, retrying after delay...');
        setTimeout(() => {
            const retryBtn = document.getElementById('add-color-btn');
            if (retryBtn) {
                window.colorManager = new ColorManager();
                console.log('ColorManager initialized on retry');
            }
        }, 1000);
    }
});

// Add notification styles
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    padding: 12px 20px;
    border-radius: 8px;
    color: white;
    font-weight: 500;
    z-index: 10000;
    transform: translateX(400px);
    transition: transform 0.3s ease;
    display: flex;
    align-items: center;
    gap: 10px;
    min-width: 250px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.notification.show {
    transform: translateX(0);
}

.notification-success {
    background: #27ae60;
}

.notification-error {
    background: #e74c3c;
}

.notification-warning {
    background: #f39c12;
}

.notification-info {
    background: #3498db;
}

.notification-close {
    background: none;
    border: none;
    color: white;
    font-size: 1.2rem;
    cursor: pointer;
    padding: 0;
    margin-left: auto;
}

.notification-close:hover {
    opacity: 0.8;
}
`;

// Inject notification styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Simple Color Variants Manager
function initColorVariants() {
    const addBtn = document.getElementById('add-variant-btn');
    const container = document.getElementById('color-variants-container');
    
    if (!addBtn || !container) return;
    
    // Add new variant
    addBtn.addEventListener('click', function() {
        addNewVariant();
    });
    
    // Initialize existing remove buttons
    updateRemoveButtons();
}

function addNewVariant() {
    const container = document.getElementById('color-variants-container');
    const variantCount = container.children.length;
    
    const newVariant = document.createElement('div');
    newVariant.className = 'color-variant';
    newVariant.innerHTML = `
        <div class="variant-row">
            <div class="color-field">
                <label>Color</label>
                <select class="form-control color-select">
                    <option value="">Select Color</option>
                    <option value="black">Black</option>
                    <option value="white">White</option>
                    <option value="red">Red</option>
                    <option value="blue">Blue</option>
                    <option value="green">Green</option>
                    <option value="yellow">Yellow</option>
                    <option value="orange">Orange</option>
                    <option value="purple">Purple</option>
                    <option value="pink">Pink</option>
                    <option value="brown">Brown</option>
                    <option value="gray">Gray</option>
                    <option value="navy">Navy</option>
                </select>
            </div>
            <div class="stock-field">
                <label>Stock</label>
                <input type="number" class="form-control stock-input" min="0" placeholder="0">
            </div>
            <div class="image-field">
                <label>Image</label>
                <input type="file" class="form-control image-input" accept="image/*">
            </div>
            <div class="action-field">
                <button type="button" class="btn btn-danger remove-variant">Remove</button>
            </div>
        </div>
    `;
    
    container.appendChild(newVariant);
    
    // Add remove functionality
    const removeBtn = newVariant.querySelector('.remove-variant');
    removeBtn.addEventListener('click', function() {
        removeVariant(newVariant);
    });
    
    updateRemoveButtons();
}

function removeVariant(variant) {
    const container = document.getElementById('color-variants-container');
    if (container.children.length > 1) {
        variant.remove();
        updateRemoveButtons();
    }
}

function updateRemoveButtons() {
    const container = document.getElementById('color-variants-container');
    const variants = container.querySelectorAll('.color-variant');
    
    variants.forEach((variant, index) => {
        const removeBtn = variant.querySelector('.remove-variant');
        if (removeBtn) {
            if (variants.length === 1) {
                removeBtn.style.display = 'none';
            } else {
                removeBtn.style.display = 'block';
                if (!removeBtn.hasEventListener) {
                    removeBtn.addEventListener('click', function() {
                        removeVariant(variant);
                    });
                    removeBtn.hasEventListener = true;
                }
            }
        }
    });
}

// Initialize when DOM loads
document.addEventListener('DOMContentLoaded', function() {
    initColorVariants();
});
