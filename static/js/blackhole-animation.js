// ASCII Black Hole Animation
class BlackHoleAnimation {
    constructor(containerId = 'body', options = {}) {
        this.container = document.querySelector(containerId) || document.body;
        this.options = {
            density: options.density || 0.02, // Character density (lower = less performance impact)
            size: options.size || 20, // Grid size
            speed: options.speed || 0.05, // Rotation speed
            color: options.color || '#ffffff', // Text color
            fontSize: options.fontSize || '12px', // Font size
            zIndex: options.zIndex || -1, // Z-index (behind content)
            ...options
        };
        
        this.grid = [];
        this.angle = 0;
        this.element = null;
        this.animationId = null;
        this.isRunning = false;
        
        this.init();
    }
    
    init() {
        // Create canvas-like element for ASCII display
        this.element = document.createElement('div');
        this.element.id = 'blackhole-ascii';
        this.element.style.position = 'fixed';
        this.element.style.top = '0';
        this.element.style.left = '0';
        this.element.style.width = '100%';
        this.element.style.height = '100%';
        this.element.style.zIndex = this.options.zIndex;
        this.element.style.pointerEvents = 'none'; // Don't interfere with clicks
        this.element.style.overflow = 'hidden';
        this.element.style.fontSize = this.options.fontSize;
        this.element.style.color = this.options.color;
        this.element.style.lineHeight = '1';
        this.element.style.fontFamily = 'monospace';
        this.element.style.textAlign = 'center';
        
        // Create a grid of characters
        this.resizeGrid();
        
        this.container.appendChild(this.element);
        
        // Handle window resize
        window.addEventListener('resize', () => this.resizeGrid());
    }
    
    resizeGrid() {
        // Calculate character grid based on screen size
        const charWidth = parseInt(this.options.fontSize) * 0.6;
        const charHeight = parseInt(this.options.fontSize);
        
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        const gridWidth = Math.ceil(width / charWidth);
        const gridHeight = Math.ceil(height / charHeight);
        
        this.options.gridWidth = gridWidth;
        this.options.gridHeight = gridHeight;
        
        // Clear existing content
        this.element.innerHTML = '';
        
        // Create character grid
        let gridHTML = '';
        for (let y = 0; y < gridHeight; y++) {
            for (let x = 0; x < gridWidth; x++) {
                // Calculate distance from center
                const centerX = gridWidth / 2;
                const centerY = gridHeight / 2;
                const dx = x - centerX;
                const dy = y - centerY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Initialize grid cell
                this.grid[y * gridWidth + x] = {
                    x: x,
                    y: y,
                    distance: distance,
                    originalDistance: distance,
                    angle: Math.atan2(dy, dx),
                    char: ' '
                };
                
                gridHTML += '<span class="bh-char" data-x="' + x + '" data-y="' + y + '"> </span>';
            }
            gridHTML += '<br>';
        }
        
        this.element.innerHTML = gridHTML;
    }
    
    animate() {
        if (!this.isRunning) return;
        
        this.angle += this.options.speed;
        
        const centerX = this.options.gridWidth / 2;
        const centerY = this.options.gridHeight / 2;
        const maxDistance = Math.sqrt(centerX * centerX + centerY * centerY);
        
        // Update each character in the grid
        for (let y = 0; y < this.options.gridHeight; y++) {
            for (let x = 0; x < this.options.gridWidth; x++) {
                const idx = y * this.options.gridWidth + x;
                const cell = this.grid[idx];
                
                // Calculate new position with rotation
                const currentAngle = cell.angle + this.angle;
                
                // Simulate matter swirling around the black hole
                let newDistance = cell.originalDistance;
                
                // Create event horizon effect (matter gets pulled in)
                if (cell.originalDistance < 8) {
                    newDistance = Math.max(1, cell.originalDistance - 0.1);
                    if (newDistance < 1) newDistance = maxDistance; // Reset when pulled in
                }
                
                // Calculate new position
                const newX = Math.round(centerX + Math.cos(currentAngle) * newDistance);
                const newY = Math.round(centerY + Math.sin(currentAngle) * newDistance);
                
                // Choose character based on position/distance
                let char = ' ';
                if (newDistance < 3) {
                    // Event horizon - use dense characters
                    char = '@';
                } else if (newDistance < 6) {
                    // Accretion disk - use medium density
                    const chars = ['$','#','&','%','*','=','+','-',':','.', ' '];
                    char = chars[Math.floor(Math.random() * 4)] || chars[0]; // Higher probability of visible chars
                } else if (newDistance < maxDistance * 0.8) {
                    // Outer region - less dense
                    const chars = ['.',':','-','=','+','*','^','~','"',',',' '];
                    char = chars[Math.floor(Math.random() * chars.length)];
                }
                
                // Update the DOM element
                const charElement = this.element.querySelector(`[data-x="${x}"][data-y="${y}"]`);
                if (charElement) {
                    charElement.textContent = char;
                    
                    // Make closer objects brighter
                    const brightness = Math.max(0.1, 1 - (newDistance / maxDistance));
                    charElement.style.opacity = brightness;
                }
            }
        }
        
        this.animationId = requestAnimationFrame(() => this.animate());
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.animate();
        }
    }
    
    stop() {
        if (this.isRunning) {
            this.isRunning = false;
            if (this.animationId) {
                cancelAnimationFrame(this.animationId);
            }
        }
    }
}

// Initialize the black hole animation when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Page-specific configuration
    let config = {
        density: 0.01,  // Low density for performance
        fontSize: '10px',  // Small font for better performance
        color: '#64b5f6', // Nice blue color for the black hole effect
        zIndex: -1  // Behind content
    };

    // Specific configuration based on the current page
    if (window.location.pathname.includes('/challenges')) {
        // Enhance the animation for the challenges page
        config = {
            ...config,
            color: '#bb86fc', // Purple color for challenges page
            fontSize: '12px', // Slightly larger for challenges page
            speed: 0.07 // Faster rotation for challenges page
        };
    }

    // Create the black hole animation
    const blackhole = new BlackHoleAnimation('body', config);

    // Start the animation
    blackhole.start();

    // Store reference for possible future use
    window.blackholeAnimation = blackhole;
});