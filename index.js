// GENERATE PASSWORD FUNCTIONALITY
function generatePassword(){
    const PasswordLenght = 8;
    const characterSet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let password = '';

    for (let i = 0; i < PasswordLenght; i++){
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        password += characterSet.charAt(randomIndex);
    };

    document.getElementById('password').value = password;
}


// RESET PASSWORD FUNCTIONAITY
function Reset(){
    document.getElementById('password').value = null;
}


// SPECIAL CHARATER FUNCTIONALIT
function generateSpecialCharacters(){

    const PasswordLenght = 8;
    const characterSet = '!@#$%^&*()_+~`|}{[]:;?><,./-=0123456789';
    let password = '';

    for (let i = 0; i < PasswordLenght; i++){
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        password += characterSet.charAt(randomIndex);
    };

    document.getElementById('password').value = password;
}


// UPPERCASE PASSWORD FUNCTIONALITY
function uppercase(){
    const PasswordLenght = 8;
    const characterSet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    let password = '';

    for (let i = 0; i < PasswordLenght; i++){
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        password += characterSet.charAt(randomIndex);
    };

    document.getElementById('password').value = password;
}


// NUMBERS PASSWORD FUNCTIONALITY
function numbers(){
    const PasswordLenght = 8;
    const characterSet = '0123456789';
    let password = '';

    for (let i = 0; i < PasswordLenght; i++){
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        password += characterSet.charAt(randomIndex);
    };

    document.getElementById('password').value = password;
}


// LOWERCASE PASSWORD FUNCTIONALITY
function lowercase(){
    const PasswordLenght = 8;
    const characterSet = 'abcdefghijklmnopqrstuvwxyz';
    let password = '';

    for (let i = 0; i < PasswordLenght; i++){
        const randomIndex = Math.floor(Math.random() * characterSet.length);
        password += characterSet.charAt(randomIndex);
    };

    document.getElementById('password').value = password;
}
