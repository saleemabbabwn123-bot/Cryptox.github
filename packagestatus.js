// Starfield Animation
const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');

// Set canvas size
function setCanvasSize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

setCanvasSize();
window.addEventListener('resize', setCanvasSize);

// Create stars
const stars = [];
const starCount = 120;

for (let i = 0; i < starCount; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.5,
        speed: Math.random() * 0.2 + 0.1,
        opacity: Math.random() * 0.8 + 0.2
    });
}

// Draw stars
function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    
    stars.forEach(star => {
        ctx.globalAlpha = star.opacity;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Move stars
        star.x -= star.speed;
        
        // Reset star position when it goes off screen
        if (star.x < 0) {
            star.x = canvas.width;
            star.y = Math.random() * canvas.height;
        }
    });
    
    requestAnimationFrame(drawStars);
}

drawStars();

// Create falling 8-point stars
function createFallingStars() {
    setInterval(() => {
        const star = document.createElement('div');
        star.className = 'star';
        
        // Random position at top
        star.style.left = Math.random() * 100 + 'vw';
        star.style.top = '-30px';
        
        // Random size
        const size = Math.random() * 15 + 8;
        star.style.width = size + 'px';
        star.style.height = size + 'px';
        
        // Random opacity
        star.style.opacity = Math.random() * 0.7 + 0.3;
        
        document.body.appendChild(star);
        
        // Animate falling
        const animation = star.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: star.style.opacity },
            { transform: `translateY(${window.innerHeight + 50}px) rotate(360deg)`, opacity: 0 }
        ], {
            duration: Math.random() * 3000 + 2000,
            easing: 'cubic-bezier(0.2, 0, 0.8, 1)'
        });
        
        // Remove star after animation
        animation.onfinish = () => {
            star.remove();
        };
    }, 500);
}

createFallingStars();

// Meter functionality - This would be connected to your backend
document.addEventListener('DOMContentLoaded', function() {
    // This is a simulation - in real implementation, this data would come from your backend
    const activePackage = {
        name: "PREMIUM PACKAGE",
        totalDuration: 15, // days
        progress: 65, // percentage
        elapsed: 9, // days
        remaining: 6 // days
    };
    
    // Update meter with package data
    function updateMeter() {
        const meterProgress = document.querySelector('.meter-progress');
        const meterValue = document.getElementById('meterValue');
        const completedValue = document.getElementById('completedValue');
        const remainingValue = document.getElementById('remainingValue');
        
        const offset = 690 - (690 * activePackage.progress / 100);
        meterProgress.style.strokeDashoffset = offset;
        meterValue.textContent = `${activePackage.progress}%`;
        completedValue.textContent = `${activePackage.progress}%`;
        remainingValue.textContent = `${100 - activePackage.progress}%`;
        
        // Update package info
        document.querySelector('.package-title span:last-child').textContent = activePackage.name;
        document.querySelector('.package-duration').innerHTML = `<i class="fas fa-clock"></i> ${activePackage.totalDuration} DAYS TOTAL`;
        document.querySelectorAll('.stat-value')[2].textContent = `${activePackage.elapsed} DAYS`;
        document.querySelectorAll('.stat-value')[3].textContent = `${activePackage.remaining} DAYS`;
    }
    
    // Initial update
    updateMeter();
    
    // In a real implementation, you would fetch data from your backend
    // setInterval(fetchPackageData, 5000); // Poll every 5 seconds for updates
});