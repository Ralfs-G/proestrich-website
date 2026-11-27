const CALC_LIMITS = {
    min: 0, 
    max: 1000000
};

function validateInput(id) {
    const input = document.getElementById(id);
    const errorEl = document.getElementById(`${id}-error`);
    const currentLang = localStorage.getItem("lang") || "lv";
    const val = parseFloat(input.value);
    
    let isValid = true;
    let message = "";

    if (input.value.trim() === "") { // Use trim() to handle whitespace-only input
        isValid = false;
        message = texts[currentLang].errorEmptyField;
    } else if (isNaN(val)) {
        isValid = false;
        message = texts[currentLang].errorInvalidNumber;
    } else if (val < CALC_LIMITS.min) {
        isValid = false;
        message = `${texts[currentLang].errorMinLimit} ${CALC_LIMITS.min}`;
    } else if (val > CALC_LIMITS.max) {
        isValid = false;
        message = `${texts[currentLang].errorMaxLimit} ${CALC_LIMITS.max}`;
    }

    if (!isValid) { // Simplified condition to always show error if not valid
        input.classList.add('error-input');
        if (errorEl) {
            // Only set text if there's a specific message, otherwise clear it
            if (message) {
                errorEl.textContent = message;
            }
            errorEl.style.display = 'block';
        }
    } else {
        input.classList.remove('error-input');
        if (errorEl) {
            errorEl.style.display = 'none';
            errorEl.textContent = "";
        }
    }
    return isValid;
}

// New price calculation function
function calculateNewPrice(area, thickness) {
    const days = Math.ceil(area / 100);

    let pricePerDay = 1000 - (days - 1) * 100;
    if (pricePerDay < 500) pricePerDay = 500;

    const thicknessCoef = thickness / 7;

    let total = days * pricePerDay * thicknessCoef;

    if (total < 1000) total = 1000;

    return Math.round(total);
}

async function calculatePrice() {
    const currentLang = localStorage.getItem("lang") || "lv";
    const resultEl = document.getElementById('result');

    // Validate all inputs first
    const isAreaValid = validateInput('area');
    const isThicknessValid = validateInput('thickness');

    // If any input is invalid, stop calculation and hide previous result
    if (!isAreaValid || !isThicknessValid) {
        resultEl.classList.remove('visible');
        return;
    }

    // Parse values only after validation passes
    const areaVal = document.getElementById('area').value;
    const thicknessVal = document.getElementById('thickness').value;
    const area = parseFloat(areaVal);
    const thickness = parseFloat(thicknessVal);

    // Essential for 3D model synchronization
    // Pass an empty string for material as it's no longer an input
    syncTo3D(areaVal, thicknessVal, '');

    try {
        const totalPrice = calculateNewPrice(area, thickness);

        resultEl.textContent = `${texts[currentLang].resultText} ${totalPrice.toFixed(2)} €`;
        if (typeof trackEvent === 'function') trackEvent('calculator_calculate_click'); // Ensure trackEvent exists
        resultEl.classList.add('visible');

    } catch (error) {
        console.error("Calculator error:", error);
        resultEl.textContent = texts[currentLang].calcError || "Error.";
        resultEl.classList.add('visible');
    }
}

function syncTo3D(area, thickness, material) {
    window.data = window.data || {};
    window.data.area = parseFloat(area) || 0;
    window.data.thickness = parseFloat(thickness) || 0;
    window.data.material = material;
}

document.addEventListener("DOMContentLoaded", () => {
    const inputs = ['area', 'thickness'];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.addEventListener('input', () => {
                // Real-time validation and 3D sync
                validateInput(id);
                syncTo3D( // Pass an empty string for material as it's no longer an input
                    document.getElementById('area').value,
                    document.getElementById('thickness').value,
                    ''
                );
                
                // Hide the result when data changes so the user knows they need to click calculate again
                document.getElementById('result').classList.remove('visible');
            });

            el.addEventListener('blur', () => {
                // Remove error styling and hide message when focus is lost
                el.classList.remove('error-input');
                const errorEl = document.getElementById(`${id}-error`);
                if (errorEl) {
                    errorEl.style.display = 'none';
                }
            });
        }
    });

    const btn = document.querySelector('#calculator button[data-key="calculateBtn"]');
    if (btn) {
        btn.onclick = null; // Remove inline handler
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            calculatePrice();
        });
    }
    });
