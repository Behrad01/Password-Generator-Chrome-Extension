const UPPERCASE_LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
const LOWERCASE_LETTERS = "abcdefghijklmnopqrstuvwxyz"
const NUMBERS = "0123456789"
const SYMBOLS = "!@#$%^&*"

function generate_password(
    length=16,
    upper=true,
    lower=true,
    digits=true,
    symbols=true
    ){

    let characters = "";
    if (upper) {
        characters += UPPERCASE_LETTERS;
    }

    if (lower) {
        characters += LOWERCASE_LETTERS;
    }

    if (digits) {
        characters += NUMBERS;
    }

    if (symbols) {
        characters += SYMBOLS;
    }

    if (!characters)
    {
        return "Check at least one checkbox"
    }

    let password = "";
    for (let i = 0; i < length; i++) {
        let random_i = Math.floor(Math.random() * characters.length);
        password += characters[random_i];
    }

    return password;
}

document.getElementById("generate-btn").addEventListener("click", function () {
    let length = Number(document.getElementById("length").value);
    let uppercase = document.getElementById("uppercase").checked;
    let lowercase = document.getElementById("lowercase").checked;
    let numbers = document.getElementById("numbers").checked;
    let symbols = document.getElementById("symbols").checked;

    let password = generate_password(length, uppercase, lowercase, numbers, symbols);

    document.getElementById("password").textContent = password;

    let strength = get_strength(password)

    // remove later
    console.log(password);
    console.log(strength);

    let strength_box = document.getElementById("strength");
    strength_box.textContent = strength

    let strength_indicator = document.getElementById("strength-indicator");
    strength_indicator.classList.remove("weak", "medium", "strong");
    strength_indicator.classList.add(strength.toLowerCase());

});

document.getElementById("length").addEventListener("input", function() {

    document.getElementById("slider-value").textContent = this.value;

});

document.getElementById("copy-btn").addEventListener("click", function () {

    let password = document.getElementById("password").textContent;

    if (password === "") {
        return;
    }

    navigator.clipboard.writeText(password);

    const img = document.querySelector("#copy-btn img");
    img.src = "images/check.png";

    setTimeout(() => {
        img.src = "images/copy_icon.png";
    }, 1000);

});

function get_strength(password){
    if (password === "Check at least one checkbox")
    {
        return
    }

    let points = 0;

    if (password.length >= 8 && password.length <= 11)
    {
        points++;
    }

    if (password.length >= 12 && password.length <= 15)
    {
        points += 2;
    }

    if (password.length >= 16 && password.length <= 31)
    {
        points += 3;
    }

    if (password.length >= 32 && password.length <= 64)
    {
        points += 4;
    }

    let specefic_weakness = true;
    for (let i = 1; i < password.length; i++)
    {
        if (password[i] != password[i - 1])
        {
            specefic_weakness = false;
        }
    }

    if (specefic_weakness)
    {
        return "Weak";
    }

    if (/^\d+$/.test(password))
    {
        return "Weak";
    }

    let has_digits = false;
    let has_uppers = false;
    let has_lowers = false;
    let has_symbols = false;

    for (let char of password) {
        if (UPPERCASE_LETTERS.includes(char)) {
            has_uppers = true;
        }

        if (LOWERCASE_LETTERS.includes(char)) {
            has_lowers = true;
        }

        if (NUMBERS.includes(char)) {
            has_digits = true;
        }

        if (SYMBOLS.includes(char)) {
            has_symbols = true;
        }
    }

    if (has_digits) {
        points++;
    }

    if (has_uppers) {
        points++;
    }

    if (has_lowers) {
        points++;
    }

    if (has_symbols) {
        points++;
    }

    if (0 <= points && points <= 3)
    {
        return "Weak";
    }

    if (4 <= points && points <= 6)
    {
        return "Medium";
    }

    if (7 <= points && points <= 9)
    {
        return "Strong";
    }

}
