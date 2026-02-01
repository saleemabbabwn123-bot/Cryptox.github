// Predefined amount options
const amountOptions = [
    { value: 10, desc: "Starter Package" },
    { value: 25, desc: "Basic Package" },
    { value: 50, desc: "Standard Package" },
    { value: 100, desc: "Premium Package" },
    { value: 250, desc: "Gold Package" },
    { value: 500, desc: "Platinum Package" },
    { value: 1000, desc: "Diamond Package" }
];

// Sample voucher history data
let voucherHistory = [
    {
        id: 1,
        code: "VCHR-5A8D3F2E1C",
        amount: 100,
        createdTime: "2023-11-15 14:30:25",
        status: "active",
        redeemedBy: null
    },
    {
        id: 2,
        code: "VCHR-9B2C4A6D8E",
        amount: 500,
        createdTime: "2023-11-14 10:15:42",
        status: "redeemed",
        redeemedBy: "458723"
    },
    {
        id: 3,
        code: "VCHR-3E7F1A9C5D",
        amount: 250,
        createdTime: "2023-11-12 16:45:18",
        status: "active",
        redeemedBy: null
    }
];

// Selected amount
let selectedAmount = 0;

// Create 500 bubbles animation
function createBubbles() {
    const bubblesContainer = document.getElementById('bubbles');
    const bubbleCount = 500;
    
    for (let i = 0; i < bubbleCount; i++) {
        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        
        const size = Math.random() * 50 + 10;
        bubble.style.width = `${size}px`;
        bubble.style.height = `${size}px`;
        bubble.style.left = `${Math.random() * 100}vw`;
        bubble.style.top = `${Math.random() * 100 + 100}vh`;
        
        const duration = Math.random() * 40 + 20;
        bubble.style.animationDuration = `${duration}s`;
        bubble.style.animationDelay = `${Math.random() * 10}s`;
        bubble.style.opacity = Math.random() * 0.4 + 0.2;
        bubble.style.transform = `rotate(${Math.random() * 360}deg)`;
        
        bubblesContainer.appendChild(bubble);
    }
}

// Populate dropdown with amount options
function populateDropdown() {
    const dropdownMenu = document.getElementById('amountDropdownMenu');
    
    amountOptions.forEach(option => {
        const dropdownOption = document.createElement('div');
        dropdownOption.className = 'dropdown-option';
        dropdownOption.innerHTML = `
            <div>
                <div>$${option.value} - ${option.desc}</div>
                <div class="amount-description">Select this amount</div>
            </div>
            <span class="amount-value">$${option.value}</span>
        `;
        dropdownOption.dataset.amount = option.value;
        
        dropdownOption.addEventListener('click', () => {
            selectedAmount = option.value;
            document.getElementById('selectedAmount').textContent = `$${option.value} - ${option.desc}`;
            
            document.querySelectorAll('.dropdown-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            dropdownOption.classList.add('selected');
            
            toggleDropdown();
            document.getElementById('createVoucherBtn').disabled = false;
        });
        
        dropdownMenu.appendChild(dropdownOption);
    });
}

// Toggle dropdown visibility
function toggleDropdown() {
    const dropdown = document.getElementById('amountDropdown');
    const dropdownMenu = document.getElementById('amountDropdownMenu');
    
    dropdown.classList.toggle('active');
    dropdownMenu.classList.toggle('show');
}

// Close dropdown when clicking outside
function closeDropdownOnClickOutside() {
    document.addEventListener('click', (event) => {
        const dropdown = document.getElementById('amountDropdown');
        const dropdownMenu = document.getElementById('amountDropdownMenu');
        
        if (!dropdown.contains(event.target) && !dropdownMenu.contains(event.target)) {
            dropdown.classList.remove('active');
            dropdownMenu.classList.remove('show');
        }
    });
}

// Generate random voucher code
function generateVoucherCode() {
    const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let code = '';
    
    for (let i = 0; i < 15; i++) {
        if (i > 0 && i % 5 === 0) {
            code += '-';
        }
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    
    return code;
}

// Format date and time
function formatDateTime(date = new Date()) {
    return date.toISOString().replace('T', ' ').substring(0, 19);
}

// Show unique loading overlay for 2 seconds
function showUniqueLoading(message = 'Processing...') {
    document.getElementById('uniqueLoadingText').textContent = message;
    document.getElementById('uniqueLoadingOverlay').classList.add('active');
    
    // Auto hide after 2 seconds
    setTimeout(() => {
        hideUniqueLoading();
    }, 2000);
}

// Hide unique loading overlay
function hideUniqueLoading() {
    document.getElementById('uniqueLoadingOverlay').classList.remove('active');
}

// Show premium notification
function showPremiumNotification(title, message) {
    document.getElementById('notificationTitle').textContent = title;
    document.getElementById('notificationMessage').textContent = message;
    
    const notification = document.getElementById('premiumNotification');
    notification.classList.add('show');
    
    // Auto hide after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Create new voucher
function createVoucher() {
    if (!selectedAmount || selectedAmount < 10) {
        alert('Please select an amount from the dropdown');
        return;
    }
    
    // Show loading
    showUniqueLoading('Creating Voucher...');
    
    // Simulate API call
    setTimeout(() => {
        const newVoucher = {
            id: voucherHistory.length + 1,
            code: generateVoucherCode(),
            amount: selectedAmount,
            createdTime: formatDateTime(),
            status: "active",
            redeemedBy: null
        };
        
        voucherHistory.unshift(newVoucher);
        populateVoucherHistory();
        
        // Show premium notification
        showPremiumNotification('Success', `Voucher created: ${newVoucher.code}`);
        
        // Reset form
        selectedAmount = 0;
        document.getElementById('selectedAmount').textContent = 'Select Amount';
        document.querySelectorAll('.dropdown-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        document.getElementById('createVoucherBtn').disabled = true;
        
        // Close dropdown
        document.getElementById('amountDropdown').classList.remove('active');
        document.getElementById('amountDropdownMenu').classList.remove('show');
    }, 2000);
}

// Redeem voucher
function redeemVoucher() {
    const voucherCode = document.getElementById('voucherCode').value.trim();
    
    if (!voucherCode || voucherCode.length < 17) {
        alert('Please enter a valid voucher code');
        return;
    }
    
    const voucher = voucherHistory.find(v => v.code === voucherCode);
    
    if (!voucher) {
        alert('Voucher not found');
        return;
    }
    
    if (voucher.status === 'redeemed') {
        alert('This voucher has already been redeemed');
        return;
    }
    
    // Show 2-second loading
    showUniqueLoading('Redeeming Voucher...');
    
    // Simulate API call
    setTimeout(() => {
        voucher.status = 'redeemed';
        voucher.redeemedBy = '873942';
        
        populateVoucherHistory();
        
        // Show premium success notification
        showPremiumNotification('Success', `Voucher redeemed! $${voucher.amount} added to your account.`);
        
        // Reset form
        document.getElementById('voucherCode').value = '';
        document.getElementById('redeemVoucherBtn').disabled = true;
    }, 2000);
}

// Populate voucher history table
function populateVoucherHistory(filter = 'all') {
    const tbody = document.getElementById('voucherHistoryBody');
    const emptyState = document.getElementById('emptyState');
    
    tbody.innerHTML = '';
    
    let filteredVouchers = voucherHistory;
    if (filter === 'active') {
        filteredVouchers = voucherHistory.filter(v => v.status === 'active');
    } else if (filter === 'redeemed') {
        filteredVouchers = voucherHistory.filter(v => v.status === 'redeemed');
    }
    
    if (filteredVouchers.length === 0) {
        emptyState.style.display = 'block';
        return;
    }
    
    emptyState.style.display = 'none';
    
    filteredVouchers.forEach(voucher => {
        const row = document.createElement('tr');
        
        const statusClass = voucher.status === 'active' ? 'status-active' : 'status-redeemed';
        const statusText = voucher.status === 'active' ? 'Active' : 'Redeemed';
        const userId = voucher.redeemedBy ? `<span class="user-id">#${voucher.redeemedBy}</span>` : '—';
        
        row.innerHTML = `
            <td>
                <span class="voucher-code">${voucher.code}</span>
            </td>
            <td>
                <span class="voucher-time">${voucher.createdTime}</span>
            </td>
            <td>
                <span class="voucher-amount">$${voucher.amount}</span>
            </td>
            <td>
                <span class="voucher-status ${statusClass}">${statusText}</span>
            </td>
            <td>${userId}</td>
            <td>
                <button class="copy-btn" data-code="${voucher.code}">
                    <i class="fas fa-copy"></i> Copy Code
                </button>
            </td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Add copy functionality WITHOUT notification
    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const code = this.getAttribute('data-code');
            copyToClipboard(code);
            
            // Simple visual feedback only
            const originalHTML = this.innerHTML;
            this.innerHTML = '<i class="fas fa-check"></i> Copied!';
            this.classList.add('copied');
            
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.classList.remove('copied');
            }, 2000);
        });
    });
}

// Copy to clipboard
function copyToClipboard(text) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.top = '0';
    textArea.style.left = '0';
    textArea.style.opacity = '0';
    
    document.body.appendChild(textArea);
    textArea.select();
    textArea.setSelectionRange(0, 99999);
    
    try {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text);
        } else {
            document.execCommand('copy');
        }
    } catch (err) {
        console.error('Failed to copy:', err);
    } finally {
        document.body.removeChild(textArea);
    }
}

// Setup filter buttons
function setupFilterButtons() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.filter-btn').forEach(b => {
                b.classList.remove('active');
            });
            
            this.classList.add('active');
            const filter = this.getAttribute('data-filter');
            populateVoucherHistory(filter);
        });
    });
}

// Setup event listeners
function setupEventListeners() {
    // Dropdown toggle
    document.getElementById('amountDropdown').addEventListener('click', function(e) {
        e.stopPropagation();
        toggleDropdown();
    });
    
    // Create voucher button
    document.getElementById('createVoucherBtn').addEventListener('click', createVoucher);
    
    // Redeem voucher button
    document.getElementById('redeemVoucherBtn').addEventListener('click', redeemVoucher);
    
    // Voucher code input - Enable button when valid code entered
    document.getElementById('voucherCode').addEventListener('input', function(e) {
        let value = this.value.replace(/[^A-Z0-9]/g, '');
        
        // Format with hyphens
        if (value.length > 5) value = value.substring(0,5) + '-' + value.substring(5);
        if (value.length > 11) value = value.substring(0,11) + '-' + value.substring(11);
        
        this.value = value.toUpperCase();
        
        // Enable/disable redeem button
        document.getElementById('redeemVoucherBtn').disabled = this.value.length < 17;
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        const dropdown = document.getElementById('amountDropdown');
        const dropdownMenu = document.getElementById('amountDropdownMenu');
        
        if (!dropdown.contains(e.target) && !dropdownMenu.contains(e.target)) {
            dropdown.classList.remove('active');
            dropdownMenu.classList.remove('show');
        }
    });
    
    // Initially disable create button
    document.getElementById('createVoucherBtn').disabled = true;
}

// Initialize the application
function init() {
    createBubbles();
    populateDropdown();
    populateVoucherHistory();
    setupFilterButtons();
    setupEventListeners();
    closeDropdownOnClickOutside();
}

// Start the application
document.addEventListener('DOMContentLoaded', init);