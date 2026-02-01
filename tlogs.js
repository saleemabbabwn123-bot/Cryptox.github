// Transaction Data with Demo Transactions
const transactions = [
    {
        id: "TX10001",
        date: "2023-11-15",
        time: "14:30",
        type: "deposit",
        description: "Bank Transfer Deposit",
        amount: 1000.00,
        currency: "USD",
        status: "completed",
        details: "Bank: Chase Bank, Account: XXXX-XXXX-7890, Reference: DP-20231115-001, Processing Fee: $0"
    },
    {
        id: "TX10002",
        date: "2023-11-14",
        time: "09:15",
        type: "referral",
        description: "Referral Commission - Level 1",
        amount: 50.00,
        currency: "USD",
        status: "completed",
        details: "Referral ID: REF-1003, User: John Smith, Commission Rate: 10%, Level: 1"
    },
    {
        id: "TX10003",
        date: "2023-11-13",
        time: "16:45",
        type: "withdrawal",
        description: "Withdrawal to Bank Account",
        amount: -500.00,
        currency: "USD",
        status: "pending",
        details: "Bank: Wells Fargo, Account: XXXX-XXXX-1234, Estimated Completion: 2-3 business days"
    },
    {
        id: "TX10004",
        date: "2023-11-12",
        time: "11:20",
        type: "coupon",
        description: "Coupon Created - WELCOME2023",
        amount: 0.00,
        currency: "USD",
        status: "completed",
        details: "Coupon Code: WELCOME2023, Value: $50 off first purchase, Expiry: 2023-12-31"
    },
    {
        id: "TX10005",
        date: "2023-11-11",
        time: "13:10",
        type: "redemption",
        description: "Coupon Redeemed - BLACKFRIDAY30",
        amount: -30.00,
        currency: "USD",
        status: "completed",
        details: "Coupon Code: BLACKFRIDAY30, Order ID: ORD-78901, Original Amount: $200, Final Amount: $170"
    },
    {
        id: "TX10006",
        date: "2023-11-10",
        time: "10:05",
        type: "profit",
        description: "Daily Profit - Gold Package",
        amount: 25.75,
        currency: "USD",
        status: "completed",
        details: "Investment ID: INV-1001, Package: Gold, Profit Rate: 0.45%, Principal: $5,500"
    },
    {
        id: "TX10007",
        date: "2023-11-09",
        time: "15:30",
        type: "deposit",
        description: "Credit Card Deposit",
        amount: 250.00,
        currency: "USD",
        status: "completed",
        details: "Card: MasterCard XXXX-XXXX-5678, Fee: $2.50, Processing Time: Instant"
    },
    {
        id: "TX10008",
        date: "2023-11-08",
        time: "18:20",
        type: "referral",
        description: "Referral Commission - Level 2",
        amount: 12.50,
        currency: "USD",
        status: "completed",
        details: "Referral ID: REF-1004, User: Sarah Johnson, Commission Rate: 5%, Level: 2"
    },
    {
        id: "TX10009",
        date: "2023-11-07",
        time: "12:00",
        type: "deposit",
        description: "PayPal Deposit",
        amount: 750.00,
        currency: "USD",
        status: "completed",
        details: "PayPal Email: user@example.com, Transaction ID: PP-987654321, Fee: $7.50"
    },
    {
        id: "TX10010",
        date: "2023-11-06",
        time: "14:15",
        type: "withdrawal",
        description: "Withdrawal to PayPal",
        amount: -300.00,
        currency: "USD",
        status: "completed",
        details: "PayPal: receiver@example.com, Processed Date: 2023-11-07, Fee: $3.00"
    },
    {
        id: "TX10011",
        date: "2023-11-05",
        time: "09:45",
        type: "profit",
        description: "Daily Profit - Silver Package",
        amount: 8.20,
        currency: "USD",
        status: "completed",
        details: "Investment ID: INV-1002, Package: Silver, Profit Rate: 0.35%, Principal: $2,300"
    },
    {
        id: "TX10012",
        date: "2023-11-04",
        time: "16:30",
        type: "deposit",
        description: "Crypto Deposit - Bitcoin",
        amount: 1500.00,
        currency: "USD",
        status: "completed",
        details: "Crypto: Bitcoin (BTC), Wallet: bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh, Amount: 0.042 BTC"
    },
    {
        id: "TX10013",
        date: "2023-11-03",
        time: "11:10",
        type: "referral",
        description: "Referral Commission - Level 1",
        amount: 75.00,
        currency: "USD",
        status: "completed",
        details: "Referral ID: REF-1005, User: Michael Brown, Commission Rate: 15%, Level: 1"
    },
    {
        id: "TX10014",
        date: "2023-11-02",
        time: "13:45",
        type: "withdrawal",
        description: "Crypto Withdrawal - Ethereum",
        amount: -800.00,
        currency: "USD",
        status: "pending",
        details: "Crypto: Ethereum (ETH), Wallet: 0x742d35Cc6634C0532925a3b844Bc9e, Amount: 0.5 ETH"
    },
    {
        id: "TX10015",
        date: "2023-11-01",
        time: "10:30",
        type: "profit",
        description: "Weekly Bonus - Platinum Package",
        amount: 120.50,
        currency: "USD",
        status: "completed",
        details: "Investment ID: INV-1003, Package: Platinum, Bonus Rate: 2.5%, Principal: $4,800"
    },
    {
        id: "TX10016",
        date: "2023-10-31",
        time: "15:20",
        type: "coupon",
        description: "Coupon Created - HALLOWEEN2023",
        amount: 0.00,
        currency: "USD",
        status: "completed",
        details: "Coupon Code: HALLOWEEN2023, Value: 25% discount, Expiry: 2023-11-07, Max Uses: 100"
    },
    {
        id: "TX10017",
        date: "2023-10-30",
        time: "14:00",
        type: "redemption",
        description: "Coupon Redeemed - FALLSALE25",
        amount: -62.50,
        currency: "USD",
        status: "completed",
        details: "Coupon Code: FALLSALE25, Order ID: ORD-78902, Original Amount: $250, Final Amount: $187.50"
    },
    {
        id: "TX10018",
        date: "2023-10-29",
        time: "09:30",
        type: "deposit",
        description: "Bank Deposit - International",
        amount: 2000.00,
        currency: "USD",
        status: "completed",
        details: "Bank: HSBC International, Account: XXXX-XXXX-9012, SWIFT: HSBCUS33, Fee: $15.00"
    },
    {
        id: "TX10019",
        date: "2023-10-28",
        time: "17:45",
        type: "referral",
        description: "Referral Commission - Level 3",
        amount: 6.25,
        currency: "USD",
        status: "completed",
        details: "Referral ID: REF-1006, User: Emma Wilson, Commission Rate: 2.5%, Level: 3"
    },
    {
        id: "TX10020",
        date: "2023-10-27",
        time: "12:15",
        type: "profit",
        description: "Monthly Profit - Diamond Package",
        amount: 450.75,
        currency: "USD",
        status: "completed",
        details: "Investment ID: INV-1004, Package: Diamond, Monthly Rate: 3.5%, Principal: $12,500"
    }
];

// Current page for pagination
let currentPage = 1;
const itemsPerPage = 10;

// Function to populate transactions table
function populateTransactions(transactionsToShow, page = 1) {
    const tbody = document.getElementById('transactionsBody');
    tbody.innerHTML = '';
    
    // Calculate start and end indices for pagination
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedTransactions = transactionsToShow.slice(startIndex, endIndex);
    
    if (paginatedTransactions.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align: center; padding: 40px;">
                    <i class="fas fa-search" style="font-size: 48px; color: #aaa; margin-bottom: 15px;"></i>
                    <div style="color: #aaa;">No transactions found matching your criteria</div>
                </td>
            </tr>
        `;
        return;
    }
    
    paginatedTransactions.forEach(transaction => {
        const row = document.createElement('tr');
        
        // Format amount with color
        const amountClass = transaction.amount >= 0 ? 'amount-positive' : 'amount-negative';
        const formattedAmount = transaction.amount >= 0 ? 
            `+$${Math.abs(transaction.amount).toFixed(2)}` : 
            `-$${Math.abs(transaction.amount).toFixed(2)}`;
        
        // Type badge
        let typeClass = '';
        let typeText = '';
        let typeIcon = '';
        
        switch(transaction.type) {
            case 'deposit':
                typeClass = 'type-deposit';
                typeText = 'Deposit';
                typeIcon = 'fa-arrow-down';
                break;
            case 'withdrawal':
                typeClass = 'type-withdrawal';
                typeText = 'Withdrawal';
                typeIcon = 'fa-arrow-up';
                break;
            case 'referral':
                typeClass = 'type-referral';
                typeText = 'Referral';
                typeIcon = 'fa-users';
                break;
            case 'coupon':
                typeClass = 'type-coupon';
                typeText = 'Coupon';
                typeIcon = 'fa-tag';
                break;
            case 'redemption':
                typeClass = 'type-redemption';
                typeText = 'Redemption';
                typeIcon = 'fa-gift';
                break;
            case 'profit':
                typeClass = 'type-profit';
                typeText = 'Profit';
                typeIcon = 'fa-chart-line';
                break;
        }
        
        // Status badge
        let statusClass = '';
        let statusText = '';
        let statusIcon = '';
        
        switch(transaction.status) {
            case 'completed':
                statusClass = 'status-completed';
                statusText = 'Completed';
                statusIcon = 'fa-check-circle';
                break;
            case 'pending':
                statusClass = 'status-pending';
                statusText = 'Pending';
                statusIcon = 'fa-clock';
                break;
            case 'failed':
                statusClass = 'status-failed';
                statusText = 'Failed';
                statusIcon = 'fa-times-circle';
                break;
        }
        
        row.innerHTML = `
            <td>${transaction.id}</td>
            <td>${transaction.date}<br><small>${transaction.time}</small></td>
            <td><div class="transaction-type ${typeClass}"><i class="fas ${typeIcon}"></i> ${typeText}</div></td>
            <td>${transaction.description}</td>
            <td class="transaction-amount ${amountClass}">${formattedAmount}</td>
            <td><div class="transaction-status ${statusClass}"><i class="fas ${statusIcon}"></i> ${statusText}</div></td>
            <td><button class="details-btn" data-id="${transaction.id}">View Details</button></td>
        `;
        
        tbody.appendChild(row);
    });
    
    // Add event listeners to detail buttons
    document.querySelectorAll('.details-btn').forEach(button => {
        button.addEventListener('click', function() {
            const transactionId = this.getAttribute('data-id');
            showTransactionDetails(transactionId);
        });
    });
}

// Function to show transaction details in modal
function showTransactionDetails(transactionId) {
    const transaction = transactions.find(t => t.id === transactionId);
    if (!transaction) return;
    
    const modalDetails = document.getElementById('modalDetails');
    
    // Format details based on transaction type
    let additionalDetails = '';
    if (transaction.type === 'referral') {
        const detailsParts = transaction.details.split(', ');
        additionalDetails = `
            <div class="detail-item detail-full">
                <div class="detail-label">Referral Information:</div>
                <div class="detail-value">${transaction.details}</div>
            </div>
        `;
    }
    
    modalDetails.innerHTML = `
        <div class="detail-item">
            <div class="detail-label">Transaction ID:</div>
            <div class="detail-value">${transaction.id}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Date & Time:</div>
            <div class="detail-value">${transaction.date} ${transaction.time}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Transaction Type:</div>
            <div class="detail-value">${getTypeText(transaction.type)}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Description:</div>
            <div class="detail-value">${transaction.description}</div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Amount:</div>
            <div class="detail-value ${transaction.amount >= 0 ? 'amount-positive' : 'amount-negative'}">
                ${transaction.amount >= 0 ? '+' : ''}${transaction.currency} ${Math.abs(transaction.amount).toFixed(2)}
            </div>
        </div>
        <div class="detail-item">
            <div class="detail-label">Status:</div>
            <div class="detail-value">${getStatusText(transaction.status)}</div>
        </div>
        ${additionalDetails}
        <div class="detail-item detail-full">
            <div class="detail-label">Additional Details:</div>
            <div class="detail-value">${transaction.details}</div>
        </div>
    `;
    
    document.getElementById('detailsModal').classList.add('active');
}

// Helper functions
function getTypeText(type) {
    const types = {
        'deposit': 'Deposit',
        'withdrawal': 'Withdrawal',
        'referral': 'Referral Commission',
        'coupon': 'Coupon Creation',
        'redemption': 'Coupon Redemption',
        'profit': 'Daily/Weekly/Monthly Profit'
    };
    return types[type] || type;
}

function getStatusText(status) {
    const statuses = {
        'completed': 'Completed',
        'pending': 'Pending',
        'failed': 'Failed'
    };
    return statuses[status] || status;
}

// Function to filter transactions
function filterTransactions(page = 1) {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.querySelector('.type-btn.active').getAttribute('data-type');
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    let filtered = transactions;
    
    // Filter by type
    if (typeFilter !== 'all') {
        filtered = filtered.filter(t => t.type === typeFilter);
    }
    
    // Filter by search term
    if (searchTerm) {
        filtered = filtered.filter(t => 
            t.id.toLowerCase().includes(searchTerm) ||
            t.description.toLowerCase().includes(searchTerm) ||
            t.details.toLowerCase().includes(searchTerm)
        );
    }
    
    // Filter by date range
    if (startDate) {
        filtered = filtered.filter(t => t.date >= startDate);
    }
    
    if (endDate) {
        filtered = filtered.filter(t => t.date <= endDate);
    }
    
    // Update total count
    document.getElementById('totalCount').textContent = `Total: ${filtered.length} Transactions`;
    
    // Update current page
    currentPage = page;
    
    // Populate table with filtered results
    populateTransactions(filtered, page);
    
    // Update pagination
    updatePagination(filtered.length, page);
}

// Function to update pagination
function updatePagination(totalItems, currentPage = 1) {
    const pagination = document.getElementById('pagination');
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    // Clear existing pagination
    pagination.innerHTML = '';
    
    if (totalPages <= 1) return;
    
    // Previous button
    if (currentPage > 1) {
        const prevBtn = document.createElement('div');
        prevBtn.className = 'page-btn';
        prevBtn.innerHTML = '<i class="fas fa-chevron-left"></i>';
        prevBtn.addEventListener('click', () => filterTransactions(currentPage - 1));
        pagination.appendChild(prevBtn);
    }
    
    // Page numbers
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    // Adjust start page if we're at the end
    if (endPage - startPage + 1 < maxVisiblePages) {
        startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
        const pageBtn = document.createElement('div');
        pageBtn.className = `page-btn ${i === currentPage ? 'active' : ''}`;
        pageBtn.textContent = i;
        pageBtn.addEventListener('click', () => filterTransactions(i));
        pagination.appendChild(pageBtn);
    }
    
    // Next button
    if (currentPage < totalPages) {
        const nextBtn = document.createElement('div');
        nextBtn.className = 'page-btn';
        nextBtn.innerHTML = '<i class="fas fa-chevron-right"></i>';
        nextBtn.addEventListener('click', () => filterTransactions(currentPage + 1));
        pagination.appendChild(nextBtn);
    }
}

// Function to calculate summary statistics
function updateSummaryStats() {
    // Calculate total income (positive amounts)
    const totalIncome = transactions
        .filter(t => t.amount > 0)
        .reduce((sum, t) => sum + t.amount, 0);
    
    // Calculate total expenses (negative amounts)
    const totalExpenses = transactions
        .filter(t => t.amount < 0)
        .reduce((sum, t) => sum + Math.abs(t.amount), 0);
    
    // Calculate balance
    const balance = totalIncome - totalExpenses;
    
    // Update summary cards
    document.querySelector('.summary-card.income .card-amount').textContent = `$${totalIncome.toFixed(2)}`;
    document.querySelector('.summary-card.expense .card-amount').textContent = `$${totalExpenses.toFixed(2)}`;
    document.querySelector('.summary-card.balance .card-amount').textContent = `$${balance.toFixed(2)}`;
    document.querySelector('.summary-card.other .card-amount').textContent = transactions.length.toString();
}

// Function to export to CSV
function exportToCSV() {
    // Get filtered transactions
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const typeFilter = document.querySelector('.type-btn.active').getAttribute('data-type');
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    let filtered = transactions;
    
    if (typeFilter !== 'all') {
        filtered = filtered.filter(t => t.type === typeFilter);
    }
    
    if (searchTerm) {
        filtered = filtered.filter(t => 
            t.id.toLowerCase().includes(searchTerm) ||
            t.description.toLowerCase().includes(searchTerm)
        );
    }
    
    if (startDate) {
        filtered = filtered.filter(t => t.date >= startDate);
    }
    
    if (endDate) {
        filtered = filtered.filter(t => t.date <= endDate);
    }
    
    // Create CSV content
    const headers = ['Transaction ID', 'Date', 'Time', 'Type', 'Description', 'Amount', 'Currency', 'Status', 'Details'];
    const csvContent = [
        headers.join(','),
        ...filtered.map(t => [
            t.id,
            t.date,
            t.time,
            getTypeText(t.type),
            `"${t.description}"`,
            t.amount.toFixed(2),
            t.currency,
            getStatusText(t.status),
            `"${t.details}"`
        ].join(','))
    ].join('\n');
    
    // Create download link
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', `transaction_log_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    alert(`Exported ${filtered.length} transactions to CSV file.`);
}

// Function to create stars for background
function createStars() {
    const starsContainer = document.getElementById('starsContainer');
    const starCount = 150;
    
    for (let i = 0; i < starCount; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        
        // Randomly assign color class
        const colors = ['white', 'blue', 'red', 'yellow'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        star.classList.add(color);
        
        // Random position and size
        const size = Math.random() * 3 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        
        // Random animation delay
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        starsContainer.appendChild(star);
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Set default dates (last 30 days)
    const today = new Date();
    const lastMonth = new Date();
    lastMonth.setDate(today.getDate() - 30);
    
    document.getElementById('startDate').valueAsDate = lastMonth;
    document.getElementById('endDate').valueAsDate = today;
    
    // Update summary statistics
    updateSummaryStats();
    
    // Populate initial transactions
    filterTransactions(1);
    
    // Add event listeners
    document.getElementById('applyFilters').addEventListener('click', () => filterTransactions(1));
    
    document.getElementById('resetFilters').addEventListener('click', function() {
        document.getElementById('searchInput').value = '';
        document.getElementById('startDate').valueAsDate = lastMonth;
        document.getElementById('endDate').valueAsDate = today;
        
        // Reset type buttons
        document.querySelectorAll('.type-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-type') === 'all') {
                btn.classList.add('active');
            }
        });
        
        filterTransactions(1);
    });
    
    // Type filter buttons
    document.querySelectorAll('.type-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterTransactions(1);
        });
    });
    
    // Search input with debounce
    let searchTimeout;
    document.getElementById('searchInput').addEventListener('input', function() {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => filterTransactions(1), 300);
    });
    
    // Date inputs
    document.getElementById('startDate').addEventListener('change', () => filterTransactions(1));
    document.getElementById('endDate').addEventListener('change', () => filterTransactions(1));
    
    // Back button
    document.getElementById('backBtn').addEventListener('click', function() {
        alert('Returning to Dashboard...');
        // In real app: window.location.href = 'dashboard.html';
    });
    
    // Export button
    document.getElementById('exportBtn').addEventListener('click', exportToCSV);
    
    // Modal close
    document.getElementById('closeModal').addEventListener('click', function() {
        document.getElementById('detailsModal').classList.remove('active');
    });
    
    // Close modal when clicking outside
    document.getElementById('detailsModal').addEventListener('click', function(e) {
        if (e.target === this) {
            this.classList.remove('active');
        }
    });
    
    // Create stars for background
    createStars();
});