const passwordInput = document.querySelector(".password-input");
const generateButton = document.querySelector(".generate-button");

const passLength = document.getElementById("passlength");
const lengthValue = document.getElementById("lengthValue");

const uppercaseCheckbox = document.getElementById("uppercase");
const lowercaseCheckbox = document.getElementById("lowercase");
const numbersCheckbox = document.getElementById("numbers");
const symbolsCheckbox = document.getElementById("symbols");

const strengthFill = document.querySelector(".strength-fill");
const strengthText = document.querySelector(".strength-text");

const checkboxes = [
    uppercaseCheckbox,
    lowercaseCheckbox,
    numbersCheckbox,
    symbolsCheckbox
];

const uppercaseLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercaseLetters = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%&*()_+-=[]{};:,.<>?";

function updateLengthText() {
    lengthValue.textContent = passLength.value;
}

function getRandomIndex(max) {
    if (window.crypto && window.crypto.getRandomValues) {
        const randomArray = new Uint32Array(1);
        window.crypto.getRandomValues(randomArray);
        return randomArray[0] % max;
    }

    return Math.floor(Math.random() * max);
}

function getAvailableCharacters() {
    let characters = "";

    if (uppercaseCheckbox.checked) {
        characters += uppercaseLetters;
    }

    if (lowercaseCheckbox.checked) {
        characters += lowercaseLetters;
    }

    if (numbersCheckbox.checked) {
        characters += numbers;
    }

    if (symbolsCheckbox.checked) {
        characters += symbols;
    }

    return characters;
}

function generatePassword() {
    const length = Number(passLength.value);
    const availableCharacters = getAvailableCharacters();

    let password = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = getRandomIndex(availableCharacters.length);
        password += availableCharacters[randomIndex];
    }

    passwordInput.value = password;
    updatePasswordStrength(password);
}

function getLengthScore(length) {
    if (length < 6) {
        return 0;
    }

    if (length < 10) {
        return 1;
    }

    if (length < 16) {
        return 2;
    }

    if (length < 24) {
        return 3;
    }

    return 4;
}

function updatePasswordStrength(password) {
    if (password.length === 0) {
        strengthText.textContent = "---";
        strengthFill.style.width = "0%";
        strengthFill.style.backgroundColor = "#e5e7eb";
        return;
    }

    const length = password.length;
    let types = 0;

    if (/[A-Z]/.test(password)) {
        types++;
    }

    if (/[a-z]/.test(password)) {
        types++;
    }

    if (/[0-9]/.test(password)) {
        types++;
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        types++;
    }

    const lengthScore = getLengthScore(length);
    const totalScore = lengthScore + types;

    if (totalScore <= 2) {
        strengthText.textContent = "Fraca";
        strengthFill.style.width = "25%";
        strengthFill.style.backgroundColor = "#ef4444";
    } else if (totalScore <= 4) {
        strengthText.textContent = "Média";
        strengthFill.style.width = "50%";
        strengthFill.style.backgroundColor = "#f59e0b";
    } else if (totalScore <= 6) {
        strengthText.textContent = "Forte";
        strengthFill.style.width = "75%";
        strengthFill.style.backgroundColor = "#22c55e";
    } else {
        strengthText.textContent = "Muito forte";
        strengthFill.style.width = "100%";
        strengthFill.style.backgroundColor = "#16a34a";
    }
}

function keepAtLeastOneCheckboxChecked(changedCheckbox) {
    const hasCheckedOption = checkboxes.some(function (checkbox) {
        return checkbox.checked;
    });

    if (!hasCheckedOption) {
        changedCheckbox.checked = true;
    }
}

passLength.addEventListener("input", function () {
    updateLengthText();
    generatePassword();
});

generateButton.addEventListener("click", function () {
    generatePassword();
});

passwordInput.addEventListener("input", function () {
    updatePasswordStrength(passwordInput.value);
});

checkboxes.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
        keepAtLeastOneCheckboxChecked(checkbox);
        generatePassword();
    });
});

updateLengthText();
generatePassword();