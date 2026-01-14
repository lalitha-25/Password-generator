const passwordOutput = document.getElementById('password-output');
const copyBtn = document.getElementById('copy-btn');
const refreshBtn = document.getElementById('refresh-btn');
const lengthSlider = document.getElementById('length-slider');
const lengthVal = document.getElementById('length-val');
const uppercaseEl = document.getElementById('uppercase');
const lowercaseEl = document.getElementById('lowercase');
const numbersEl = document.getElementById('numbers');
const symbolsEl = document.getElementById('symbols');
const generateBtn = document.getElementById('generate-btn');
const strengthFill = document.getElementById('strength-fill');
const strengthText = document.getElementById('strength-text');
const toast = document.getElementById('toast');

const charSets = {
    uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
    lowercase: 'abcdefghijklmnopqrstuvwxyz',
    numbers: '0123456789',
    symbols: '!@#$%^&*()_+~`|}{[]\:;?><,./-='
};

// Update length display
lengthSlider.addEventListener('input', () => {
    lengthVal.textContent = lengthSlider.value;
});

// Generate password
function generatePassword() {
    const length = lengthSlider.value;
    let allowedChars = '';

    if (uppercaseEl.checked) allowedChars += charSets.uppercase;
    if (lowercaseEl.checked) allowedChars += charSets.lowercase;
    if (numbersEl.checked) allowedChars += charSets.numbers;
    if (symbolsEl.checked) allowedChars += charSets.symbols;

    if (allowedChars === '') {
        passwordOutput.value = '';
        updateStrength(0);
        return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }

    passwordOutput.value = password;
    updateStrength(calculateStrength(password));
}

// Calculate strength
function calculateStrength(password) {
    let score = 0;
    if (!password) return 0;

    // Length contribution
    score += password.length * 2;

    // Diversity contribution
    if (/[A-Z]/.test(password)) score += 10;
    if (/[a-z]/.test(password)) score += 10;
    if (/[0-9]/.test(password)) score += 10;
    if (/[^A-Za-z0-9]/.test(password)) score += 15;

    // Bonus for high entropy
    const uniqueChars = new Set(password).size;
    score += uniqueChars * 2;

    return Math.min(100, score);
}

// Update strength UI
function updateStrength(score) {
    let color = '';
    let text = '';
    let width = score + '%';

    if (score === 0) {
        color = 'transparent';
        text = 'Select options';
        width = '0%';
    } else if (score < 40) {
        color = '#ef4444'; // Danger
        text = 'Weak';
    } else if (score < 70) {
        color = '#f59e0b'; // Warning
        text = 'Medium';
    } else if (score < 90) {
        color = '#10b981'; // Success
        text = 'Strong';
    } else {
        color = '#6366f1'; // Premium Indigo
        text = 'Bulletproof';
    }

    strengthFill.style.backgroundColor = color;
    strengthFill.style.width = width;
    strengthText.textContent = `Strength: ${text}`;
    strengthText.style.color = score === 0 ? '#94a3b8' : color;
}

// Copy to clipboard
function copyToClipboard() {
    if (!passwordOutput.value) return;

    navigator.clipboard.writeText(passwordOutput.value).then(() => {
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    });
}

// Event Listeners
generateBtn.addEventListener('click', generatePassword);
refreshBtn.addEventListener('click', generatePassword);
copyBtn.addEventListener('click', copyToClipboard);

// Initial generation
generatePassword();
