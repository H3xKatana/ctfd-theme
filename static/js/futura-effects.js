// Futuristic effects for Fennec Theme
document.addEventListener('DOMContentLoaded', function() {
  // Add floating particles effect to the background
  createFloatingParticles();
  
  // Add glitch effect to headings
  addGlitchEffect();
  
  // Add hover effects to all buttons and links
  addHoverEffects();
  
  // Add cyber grid effect to body
  addGridEffect();
  
  // Animate elements as they come into view
  animateOnScroll();
});

function createFloatingParticles() {
  const particleCount = 50;
  const container = document.body;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('futura-particle');
    
    // Random position
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    
    // Random size
    const size = Math.random() * 3 + 1;
    
    // Random animation duration
    const duration = Math.random() * 20 + 10;
    
    particle.style.left = `${posX}vw`;
    particle.style.top = `${posY}vh`;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    
    // Random color - blueish or greenish
    const colors = ['#00b7ff', '#00ff9d', '#00e6ff', '#00ffaa'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    particle.style.backgroundColor = color;
    
    particle.style.animation = `float ${duration}s linear infinite`;
    particle.style.opacity = Math.random() * 0.5 + 0.1;
    particle.style.borderRadius = '50%';
    particle.style.position = 'fixed';
    particle.style.zIndex = '1';
    particle.style.pointerEvents = 'none';
    
    container.appendChild(particle);
  }
  
  // Add keyframes for floating animation
  const style = document.createElement('style');
  style.innerHTML = `
    @keyframes float {
      0% {
        transform: translate(0, 0);
        opacity: 0.1;
      }
      25% {
        transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
        opacity: ${Math.random() * 0.5 + 0.1};
      }
      50% {
        transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
        opacity: ${Math.random() * 0.5 + 0.1};
      }
      75% {
        transform: translate(${Math.random() * 100 - 50}px, ${Math.random() * 100 - 50}px);
        opacity: ${Math.random() * 0.5 + 0.1};
      }
      100% {
        transform: translate(0, 0);
        opacity: 0.1;
      }
    }
  `;
  document.head.appendChild(style);
}

function addGlitchEffect() {
  const headings = document.querySelectorAll('h1, h2, h3, h4, h5, h6');
  
  headings.forEach(heading => {
    heading.classList.add('futura-glitch');
    
    // Add pseudo-elements for glitch effect
    const style = document.createElement('style');
    style.innerHTML = `
      .futura-glitch {
        position: relative;
      }
      
      .futura-glitch::before,
      .futura-glitch::after {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
      }
      
      .futura-glitch::after {
        left: 2px;
        text-shadow: -1px 0 #ff00c1;
        clip: rect(44px, 450px, 56px, 0);
        animation: glitch-anim-2 3s infinite linear alternate-reverse;
      }
      
      .futura-glitch::before {
        left: -2px;
        text-shadow: -1px 0 #00fff9, 1px 0 #ff00c1;
        clip: rect(44px, 450px, 56px, 0);
        animation: glitch-anim 5s infinite linear alternate-reverse;
      }
      
      @keyframes glitch-anim {
        0% { clip: rect(42px, 9999px, 44px, 0); }
        5% { clip: rect(12px, 9999px, 59px, 0); }
        10% { clip: rect(48px, 9999px, 29px, 0); }
        15% { clip: rect(42px, 9999px, 73px, 0); }
        20% { clip: rect(63px, 9999px, 27px, 0); }
        25% { clip: rect(34px, 9999px, 55px, 0); }
        30% { clip: rect(86px, 9999px, 73px, 0); }
        35% { clip: rect(20px, 9999px, 20px, 0); }
        40% { clip: rect(26px, 9999px, 60px, 0); }
        45% { clip: rect(25px, 9999px, 66px, 0); }
        50% { clip: rect(57px, 9999px, 98px, 0); }
        55% { clip: rect(5px, 9999px, 46px, 0); }
        60% { clip: rect(78px, 9999px, 50px, 0); }
        65% { clip: rect(65px, 9999px, 52px, 0); }
        70% { clip: rect(6px, 9999px, 100px, 0); }
        75% { clip: rect(7px, 9999px, 100px, 0); }
        80% { clip: rect(14px, 9999px, 93px, 0); }
        85% { clip: rect(73px, 9999px, 98px, 0); }
        90% { clip: rect(2px, 9999px, 21px, 0); }
        95% { clip: rect(51px, 9999px, 30px, 0); }
        100% { clip: rect(83px, 9999px, 28px, 0); }
      }
      
      @keyframes glitch-anim-2 {
        0% { clip: rect(65px, 9999px, 100px, 0); }
        5% { clip: rect(52px, 9999px, 74px, 0); }
        10% { clip: rect(79px, 9999px, 85px, 0); }
        15% { clip: rect(75px, 9999px, 5px, 0); }
        20% { clip: rect(67px, 9999px, 61px, 0); }
        25% { clip: rect(14px, 9999px, 79px, 0); }
        30% { clip: rect(1px, 9999px, 66px, 0); }
        35% { clip: rect(86px, 9999px, 30px, 0); }
        40% { clip: rect(23px, 9999px, 98px, 0); }
        45% { clip: rect(85px, 9999px, 72px, 0); }
        50% { clip: rect(71px, 9999px, 75px, 0); }
        55% { clip: rect(28px, 9999px, 84px, 0); }
        60% { clip: rect(45px, 9999px, 4px, 0); }
        65% { clip: rect(38px, 9999px, 12px, 0); }
        70% { clip: rect(71px, 9999px, 75px, 0); }
        75% { clip: rect(59px, 9999px, 98px, 0); }
        80% { clip: rect(41px, 9999px, 11px, 0); }
        85% { clip: rect(82px, 9999px, 53px, 0); }
        90% { clip: rect(82px, 9999px, 20px, 0); }
        95% { clip: rect(47px, 9999px, 73px, 0); }
        100% { clip: rect(30px, 9999px, 99px, 0); }
      }
    `;
    document.head.appendChild(style);
    
    // Store the text content to use in the glitch effect
    heading.setAttribute('data-text', heading.textContent);
  });
}

function addHoverEffects() {
  // Add hover effect to buttons
  const buttons = document.querySelectorAll('.btn');
  buttons.forEach(button => {
    button.classList.add('futura-hover');
    
    button.addEventListener('mouseenter', function() {
      this.classList.add('futura-hover-active');
    });
    
    button.addEventListener('mouseleave', function() {
      this.classList.remove('futura-hover-active');
    });
  });
  
  // Add CSS for hover effects
  const style = document.createElement('style');
  style.innerHTML = `
    .futura-hover {
      position: relative;
      overflow: hidden;
    }
    
    .futura-hover::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
      transition: 0.5s;
    }
    
    .futura-hover-active::before {
      left: 100%;
    }
  `;
  document.head.appendChild(style);
}

function addGridEffect() {
  const gridContainer = document.createElement('div');
  gridContainer.classList.add('cyber-grid-bg');
  gridContainer.style.position = 'fixed';
  gridContainer.style.top = '0';
  gridContainer.style.left = '0';
  gridContainer.style.width = '100%';
  gridContainer.style.height = '100%';
  gridContainer.style.zIndex = '0';
  gridContainer.style.pointerEvents = 'none';
  gridContainer.style.opacity = '0.1';
  document.body.appendChild(gridContainer);
  
  // Add CSS for the grid
  const style = document.createElement('style');
  style.innerHTML = `
    .cyber-grid-bg {
      background-image: 
        linear-gradient(rgba(0, 183, 255, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0, 183, 255, 0.1) 1px, transparent 1px);
      background-size: 40px 40px;
      animation: grid-move 20s linear infinite;
    }
    
    @keyframes grid-move {
      0% { transform: translate(0, 0); }
      100% { transform: translate(40px, 40px); }
    }
  `;
  document.head.appendChild(style);
}

function animateOnScroll() {
  const observerOptions = {
    threshold: 0.1
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('futura-animated');
      }
    });
  }, observerOptions);
  
  // Add animation class to elements
  const elements = document.querySelectorAll('.card, .jumbotron, .alert, .table, .form-control');
  elements.forEach(el => {
    el.classList.add('futura-animate-init');
    observer.observe(el);
  });
  
  // Add CSS for scroll animations
  const style = document.createElement('style');
  style.innerHTML = `
    .futura-animate-init {
      opacity: 0;
      transform: translateY(20px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .futura-animated {
      opacity: 1;
      transform: translateY(0);
    }
  `;
  document.head.appendChild(style);
}

// Add a console message for the theme
console.log('Fennec Theme - Futuristic Blueish-Greenish Theme loaded');
console.log('Designed by 0xkatan');