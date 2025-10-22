document.addEventListener('DOMContentLoaded', () => {

    // --- SOUND EFFECTS ---
    const moveSound = new Audio('https://www.soundjay.com/buttons/sounds/button-7.mp3');
    moveSound.volume = 0.2;
    moveSound.loop = true; 
    const errorSound = new Audio('https://www.soundjay.com/button/sounds/button-10.mp3');
    
    // Global click sound
    document.addEventListener('click', () => {
        errorSound.play().catch(e => {});
    });
    
    // --- Get all main elements ---
    const mainContainer = document.querySelector('.container');
    const allControlGroups = document.querySelectorAll('.control-group');
    const colorSlider = document.getElementById('colorSlider');
    const monthSlider = document.getElementById('monthSlider');
    const daySlider = document.getElementById('daySlider');
    const imageDistraction = document.getElementById('imageDistraction'); // For chatbot chaos mode
    const randomShapesContainer = document.getElementById('randomShapesContainer'); // For mood shapes

    // --- Global variables for combined effects ---
    let currentHue = 0; // The page's main hue
    let currentBlur = 0;
    function updateMainFilter() {
        mainContainer.style.filter = `hue-rotate(${currentHue}deg) blur(${currentBlur}px)`;
    }


    // --- PASSWORD SCRAMBLER --- (Still controls page hue)
    const passwordInput = document.getElementById('passwordInput');
    passwordInput.addEventListener('keydown', (e) => {
        e.preventDefault(); 
        const char = e.key;
        if (char.length === 1) {
            const val = passwordInput.value;
            const randomPos = Math.floor(Math.random() * val.length);
            passwordInput.value = val.slice(0, randomPos) + char + val.slice(randomPos);
        }
        currentHue = (Math.random() * 360); // Random hue for page
        updateMainFilter(); // Update combined filter
    });


    // --- 1. "Master Volume" slider controls FONT SIZE
    const volumeSlider = document.getElementById('volumeSlider');
    volumeSlider.oninput = () => {
        const fontSize = (volumeSlider.value / 100) * 35 + 5;
        document.body.style.fontSize = `${fontSize}px`;
    };

    // --- 2. "Mood Color" slider (NEW: RANDOM SHAPES)
    const activeShapes = []; // Keep track of active shapes
    colorSlider.oninput = () => {
        const numShapes = colorSlider.value; // Slider controls number of shapes

        // Remove excess shapes
        while (activeShapes.length > numShapes) {
            const shapeToRemove = activeShapes.pop();
            shapeToRemove.remove();
        }

        // Add new shapes
        while (activeShapes.length < numShapes) {
            const shape = document.createElement('div');
            shape.className = 'random-shape';
            
            // Random size, color, and shape type
            const size = Math.random() * 100 + 30; // 30px to 130px
            shape.style.width = `${size}px`;
            shape.style.height = `${size}px`;
            shape.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
            
            const shapeType = Math.floor(Math.random() * 3); // 0:circle, 1:square, 2:triangle
            if (shapeType === 0) shape.style.borderRadius = '50%'; // Circle
            else if (shapeType === 1) shape.style.borderRadius = '0'; // Square
            else shape.style.clipPath = 'polygon(50% 0%, 0% 100%, 100% 100%)'; // Triangle

            // Random initial position
            shape.style.top = `${Math.random() * 100}vh`;
            shape.style.left = `${Math.random() * 100}vw`;

            randomShapesContainer.appendChild(shape);
            activeShapes.push(shape);
        }
    };
    
    // --- 3. "Phone Number" input (Kept)
    const phoneInput = document.getElementById('phoneInput');
    const navLinks = Array.from(document.getElementById('mainNav').getElementsByTagName('a'));
    const originalNavText = navLinks.map(a => a.textContent);
    
    phoneInput.addEventListener('input', (e) => {
        const lastChar = phoneInput.value.slice(-1);
        phoneInput.style.borderColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        if (e.inputType === 'deleteContentBackward') {
             navLinks.forEach((a, i) => { a.textContent = originalNavText[i]; });
        } else {
            navLinks.forEach(a => { a.textContent += lastChar; });
        }
    });

    // --- 4. "Birthday Day" slider (Page Cut Effect)
    daySlider.oninput = () => {
        const cut = daySlider.value * 2; // 0 to 100
        mainContainer.style.clipPath = `inset(0 ${cut}% 0 0)`;
        document.getElementById('dayValue').textContent = daySlider.value;
    };

    // --- 5. "Birthday Month" slider (Page Blur Effect)
    monthSlider.oninput = () => {
        currentBlur = (monthSlider.value - 10) / 10; // 0 to 9px
        updateMainFilter();
        document.getElementById('monthValue').textContent = monthSlider.value;
    };
    
    // --- 6. "Birthday Year" slider (auto) changes FONT FAMILY
    const yearSlider = document.getElementById('yearSlider');
    const fonts = ['Comic Sans MS', 'Times New Roman', 'Arial', 'Papyrus', 'Impact'];
    let fontIndex = 0;
    function animateYearSlider() {
        let val = parseFloat(yearSlider.value);
        if (val >= 1991) val = 1990; 
        yearSlider.value = val + 0.01;
        document.getElementById('yearValue').textContent = parseFloat(yearSlider.value).toFixed(2);
        fontIndex = (fontIndex + 1) % fonts.length;
        document.body.style.fontFamily = fonts[fontIndex];
        requestAnimationFrame(animateYearSlider);
    }
    animateYearSlider(); 

    // --- Submit button opens "Worst UI" Popup
    const submitBtn = document.getElementById('submitBtn');
    const popupPage = document.getElementById('popupPage');
    const mainPageReturnBtn = document.getElementById('mainPageReturnBtn');

    submitBtn.addEventListener('click', () => {
        popupPage.style.display = 'flex';
        // Show the return button after a random delay
        setTimeout(() => {
            mainPageReturnBtn.style.display = 'block';
        }, Math.random() * 5000 + 2000); // 2 to 7 seconds
    });

    // --- NEW: Logic for the "Worst UI" Popup Form
    const popupText1 = document.getElementById('popupText1');
    const popupInput1 = document.getElementById('popupInput1');
    const popupInput2 = document.getElementById('popupInput2');
    const popupActionBtn = document.getElementById('popupActionBtn');

    // 1. Popup text changes on hover
    popupText1.addEventListener('mouseover', () => {
        popupText1.textContent = "Are you sure you want to proceed? This cannot be undone.";
        popupText1.style.color = `hsl(${Math.random() * 360}, 100%, 70%)`;
    });
    popupText1.addEventListener('mouseout', () => {
        popupText1.textContent = "Data corruption detected. Please fill out this form to proceed.";
        popupText1.style.color = '#0fa';
    });

    // 2. Popup Input 1 (Name backwards) flashes border and shifts label on focus
    const popupLabel1 = popupInput1.previousElementSibling; // Get the label
    popupInput1.addEventListener('focus', () => {
        popupInput1.style.borderColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        popupLabel1.style.transform = `translateX(${Math.random() * 50 - 25}px) translateY(${Math.random() * 20 - 10}px)`;
    });
    popupInput1.addEventListener('blur', () => {
        popupInput1.style.borderColor = '#0f0';
        popupLabel1.style.transform = 'none';
    });
    popupInput1.addEventListener('keydown', (e) => { // Typing backwards
        if (e.key === 'Backspace') return; 
        e.preventDefault();
        popupInput1.value = e.key + popupInput1.value;
    });

    // 3. Popup Input 2 (Color Hex) makes text unreadable on hover
    popupInput2.addEventListener('mouseover', () => {
        popupInput2.style.color = 'transparent'; // Make text disappear
        popupInput2.style.textShadow = '0 0 5px rgba(255,255,255,0.5)'; // But add a glow
    });
    popupInput2.addEventListener('mouseout', () => {
        popupInput2.style.color = '#0f0';
        popupInput2.style.textShadow = 'none';
    });

    // 4. Popup Action Button is a runaway button
    popupActionBtn.addEventListener('mouseover', () => {
        errorSound.play();
        const containerRect = popupActionBtn.parentElement.getBoundingClientRect();
        popupActionBtn.style.top = `${Math.random() * (containerRect.height - 50)}px`;
        popupActionBtn.style.left = `${Math.random() * (containerRect.width - popupActionBtn.offsetWidth)}px`;
    });

    // 5. Return to Main Page Button
    mainPageReturnBtn.addEventListener('click', () => {
        popupPage.style.display = 'none';
        mainPageReturnBtn.style.display = 'none'; // Hide itself
        // Reset some main page effects if desired
        mainContainer.style.clipPath = 'none';
        mainContainer.style.filter = 'none';
        currentBlur = 0;
        currentHue = 0;
        updateMainFilter();
    });


    // --- Cookie Banner --- (Kept)
    const cookieAccept = document.getElementById('cookieAccept');
    const cookieDecline = document.getElementById('cookieDecline');
    cookieAccept.addEventListener('mouseover', () => {
        cookieAccept.parentElement.insertBefore(cookieDecline, cookieAccept);
    });
    cookieDecline.addEventListener('click', () => {
        document.getElementById('cookieBanner').style.display = 'none';
    });
    
    // --- Chatbot "Chaos Mode" Toggle ---
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const userInput = document.getElementById('userInput');
    let isChaosMode = false;
    let chaosInterval;
    let imageDistractionInterval;

    sendBtn.addEventListener('click', () => {
        isChaosMode = !isChaosMode; // Toggle the mode
        
        const botP = document.createElement('p');
        botP.className = 'bot-msg';

        if (isChaosMode) {
            // --- START CHAOS ---
            botP.textContent = `CHAOS MODE: ENGAGED! 🤪 (Click 'Send' again to stop)`;
            moveSound.play().catch(e => {}); // Start looping sound
            
            // Randomly move all control groups
            chaosInterval = setInterval(() => {
                allControlGroups.forEach(group => {
                    const x = (Math.random() - 0.5) * 30;
                    const y = (Math.random() - 0.5) * 30;
                    const rot = (Math.random() - 0.5) * 10;
                    group.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg)`;
                });
            }, 200);

            // Make the image distraction move randomly
            imageDistraction.style.display = 'block';
            imageDistractionInterval = setInterval(() => {
                imageDistraction.style.top = `${Math.random() * 100}vh`;
                imageDistraction.style.left = `${Math.random() * 100}vw`;
                imageDistraction.style.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
                const iconIndex = Math.floor(Math.random() * icons.length);
                imageDistraction.textContent = icons[iconIndex];
            }, 1000);

        } else {
            // --- STOP CHAOS ---
            botP.textContent = `Chaos mode disengaged. Thank goodness.`;
            moveSound.pause(); // Stop looping sound
            moveSound.currentTime = 0;
            
            clearInterval(chaosInterval); // Stop control group movement
            clearInterval(imageDistractionInterval); // Stop image distraction movement
            imageDistraction.style.display = 'none'; // Hide image distraction

            allControlGroups.forEach(group => {
                group.style.transform = 'none'; // Reset all positions
            });
        }
        
        chatMessages.appendChild(botP);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    });
});