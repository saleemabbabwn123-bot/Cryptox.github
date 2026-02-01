// Create colorful stars
function createStars() {
    const container = document.getElementById('starsContainer');
    const starColors = ['white', 'blue', 'red', 'yellow'];
    
    for (let i = 0; i < 150; i++) {
        const star = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const color = starColors[Math.floor(Math.random() * starColors.length)];
        
        star.classList.add('star', color);
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(star);
    }
}

// Draw connector lines between team members based on parent-child relationships
function drawConnectors() {
    const container = document.getElementById('treeContainer');
    
    // Remove existing connectors
    const existingConnectors = container.querySelectorAll('.connector');
    existingConnectors.forEach(connector => connector.remove());
    
    // Get all member cards
    const allCards = container.querySelectorAll('.member-card');
    
    // Create a map of cards by their ID
    const cardMap = {};
    allCards.forEach(card => {
        const id = card.dataset.id;
        if (id) {
            cardMap[id] = card;
        }
    });
    
    // Draw connectors for each card that has a parent
    allCards.forEach(card => {
        const parentId = card.dataset.parent;
        if (parentId && cardMap[parentId]) {
            const parentCard = cardMap[parentId];
            connectCards(parentCard, card);
        }
    });
}

function connectCards(parentCard, childCard) {
    const container = document.getElementById('treeContainer');
    const containerRect = container.getBoundingClientRect();
    const parentRect = parentCard.getBoundingClientRect();
    const childRect = childCard.getBoundingClientRect();
    
    // Calculate positions relative to container
    const parentX = parentRect.left + parentRect.width/2 - containerRect.left;
    const parentY = parentRect.bottom - containerRect.top;
    const childX = childRect.left + childRect.width/2 - containerRect.left;
    const childY = childRect.top - containerRect.top;
    
    // Vertical line from parent to midway point
    const vertical1 = document.createElement('div');
    vertical1.className = 'connector';
    vertical1.style.position = 'absolute';
    vertical1.style.width = '2px';
    vertical1.style.height = '20px';
    vertical1.style.left = parentX + 'px';
    vertical1.style.top = parentY + 'px';
    vertical1.style.background = 'linear-gradient(to bottom, rgba(255,215,0,0.5), rgba(255,215,0,0.3))';
    container.appendChild(vertical1);
    
    // Calculate curve or straight line
    const midY = parentY + 20 + (childY - parentY - 20) / 2;
    
    // Bezier curve connector
    const curve = document.createElement('div');
    curve.className = 'connector';
    curve.style.position = 'absolute';
    curve.style.left = Math.min(parentX, childX) + 'px';
    curve.style.top = (parentY + 20) + 'px';
    curve.style.width = Math.abs(childX - parentX) + 'px';
    curve.style.height = (childY - parentY - 20) + 'px';
    curve.style.border = 'none';
    curve.style.background = 'none';
    
    // Create SVG for curved line
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute('width', '100%');
    svg.setAttribute('height', '100%');
    svg.style.position = 'absolute';
    svg.style.top = '0';
    svg.style.left = '0';
    
    const path = document.createElementNS(svgNS, "path");
    const startX = parentX - Math.min(parentX, childX);
    const endX = childX - Math.min(parentX, childX);
    
    path.setAttribute('d', `M ${startX} 0 C ${startX} ${(midY - parentY - 20)/2}, ${endX} ${(midY - parentY - 20)/2}, ${endX} ${childY - parentY - 20}`);
    path.setAttribute('stroke', 'rgba(255,215,0,0.5)');
    path.setAttribute('stroke-width', '2');
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke-linecap', 'round');
    
    svg.appendChild(path);
    curve.appendChild(svg);
    container.appendChild(curve);
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short'
    });
}

// Format currency
function formatCurrency(amount) {
    return '₹' + amount.toLocaleString('en-IN');
}

// Show member popup
function showMemberPopup(card, event) {
    const popup = document.getElementById('memberPopup');
    
    // Get data from card
    const name = card.querySelector('.member-name').textContent;
    const userId = card.dataset.userid;
    const investment = parseInt(card.dataset.investment);
    const plan = card.dataset.plan;
    const joiningDate = card.dataset.joining;
    const teamSize = card.dataset.team;
    const earnings = parseInt(card.dataset.earnings);
    const lastPayout = card.dataset.lastpayout;
    const avatar = card.querySelector('img.member-avatar');
    
    // Create popup content
    let popupHTML = `
        <div class="popup-header">
            ${avatar ? `<img src="${avatar.src}" alt="Avatar" class="popup-avatar">` : 
                       `<div class="default-avatar" style="width:40px;height:40px;margin-right:10px;">
                            <i class="fas fa-user"></i>
                        </div>`}
            <div>
                <div class="popup-name">${name}</div>
                <div class="popup-id">${userId}</div>
            </div>
        </div>
        <div class="popup-details">
            <div class="popup-row">
                <div class="popup-label">Joined</div>
                <div class="popup-value">${formatDate(joiningDate)}</div>
            </div>
            <div class="popup-row">
                <div class="popup-label">Team</div>
                <div class="popup-value">${teamSize} members</div>
            </div>
            <div class="popup-row">
                <div class="popup-label">Investment</div>
                <div class="popup-value popup-investment">${formatCurrency(investment)}</div>
            </div>
            <div class="popup-row">
                <div class="popup-label">Plan</div>
                <div class="popup-value popup-plan">${plan}</div>
            </div>
            <div class="popup-row">
                <div class="popup-label">Earnings</div>
                <div class="popup-value">${formatCurrency(earnings)}</div>
            </div>
            <div class="popup-row">
                <div class="popup-label">Last Payout</div>
                <div class="popup-value">${formatDate(lastPayout)}</div>
            </div>
        </div>
    `;
    
    popup.innerHTML = popupHTML;
    popup.style.display = 'block';
    
    // Position popup near the cursor
    const popupWidth = popup.offsetWidth;
    const popupHeight = popup.offsetHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    
    let left = event.clientX + 10;
    let top = event.clientY + 10;
    
    // Adjust if popup would go off screen
    if (left + popupWidth > viewportWidth) {
        left = event.clientX - popupWidth - 10;
    }
    if (top + popupHeight > viewportHeight) {
        top = event.clientY - popupHeight - 10;
    }
    
    popup.style.left = left + 'px';
    popup.style.top = top + 'px';
    
    // Highlight the clicked card
    document.querySelectorAll('.member-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');
}

// Hide popup
function hidePopup() {
    const popup = document.getElementById('memberPopup');
    popup.style.display = 'none';
}

// Setup member card interactions
function setupMemberInteractions() {
    const memberCards = document.querySelectorAll('.member-card');
    const popup = document.getElementById('memberPopup');
    
    let popupTimeout;
    
    memberCards.forEach(card => {
        // Click to show popup
        card.addEventListener('click', (e) => {
            e.stopPropagation();
            showMemberPopup(card, e);
        });
        
        // Show popup on hover with delay
        card.addEventListener('mouseenter', (e) => {
            clearTimeout(popupTimeout);
            popupTimeout = setTimeout(() => {
                showMemberPopup(card, e);
            }, 300);
        });
        
        // Hide popup when mouse leaves
        card.addEventListener('mouseleave', () => {
            clearTimeout(popupTimeout);
            setTimeout(() => {
                if (!popup.matches(':hover')) {
                    hidePopup();
                }
            }, 100);
        });
    });
    
    // Hide popup when mouse leaves popup
    popup.addEventListener('mouseleave', () => {
        setTimeout(() => {
            if (!document.querySelector('.member-card:hover')) {
                hidePopup();
            }
        }, 100);
    });
    
    // Hide popup when clicking outside
    document.addEventListener('click', (e) => {
        if (!popup.contains(e.target) && !e.target.closest('.member-card')) {
            hidePopup();
        }
    });
    
    // Hide popup with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            hidePopup();
        }
    });
}

// Filter team members
function setupFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('searchInput');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            filterMembers(filter, searchInput.value);
        });
    });
    
    searchInput.addEventListener('input', () => {
        const activeFilter = document.querySelector('.filter-btn.active').dataset.filter;
        filterMembers(activeFilter, searchInput.value);
    });
}

function filterMembers(filter, searchText) {
    const memberCards = document.querySelectorAll('.member-card:not(.active)');
    const searchLower = searchText.toLowerCase();
    
    let anyVisible = false;
    
    memberCards.forEach(card => {
        const name = card.querySelector('.member-name').textContent.toLowerCase();
        const userId = card.querySelector('.member-id').textContent.toLowerCase();
        const status = card.querySelector('.member-status').classList.contains('status-active') ? 'active' : 'inactive';
        const level = parseInt(card.closest('.tree-level').dataset.level);
        const isDirect = level === 1;
        const investment = parseInt(card.dataset.investment);
        const isPremium = investment >= 15000;
        
        let shouldShow = true;
        
        // Apply filter
        if (filter === 'active' && status !== 'active') shouldShow = false;
        if (filter === 'direct' && !isDirect) shouldShow = false;
        if (filter === 'premium' && !isPremium) shouldShow = false;
        
        // Apply search
        if (searchLower && !name.includes(searchLower) && !userId.includes(searchLower)) {
            shouldShow = false;
        }
        
        card.style.display = shouldShow ? 'block' : 'none';
        card.style.opacity = shouldShow ? '1' : '0.3';
        card.style.pointerEvents = shouldShow ? 'auto' : 'none';
        
        if (shouldShow) anyVisible = true;
    });
    
    // Show/hide tree levels based on visibility
    const treeLevels = document.querySelectorAll('.tree-level');
    treeLevels.forEach(level => {
        const levelCards = level.querySelectorAll('.member-card');
        const anyCardVisible = Array.from(levelCards).some(card => 
            card.style.display !== 'none' && card.style.opacity !== '0.3'
        );
        level.style.display = anyCardVisible ? 'flex' : 'none';
    });
    
    // Hide popup when filtering
    hidePopup();
    
    // Redraw connectors after filtering
    setTimeout(drawConnectors, 100);
}

// Initialize everything
window.addEventListener('load', () => {
    createStars();
    setupFilters();
    setupMemberInteractions();
    
    // Draw connectors after a short delay to ensure DOM is fully rendered
    setTimeout(() => {
        drawConnectors();
    }, 300);
    
    // Redraw connectors on resize
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            drawConnectors();
        }, 250);
    });
});