

const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");



form.addEventListener('submit', (e) => {
    e.preventDefault(); // not refresh the page

    const isRequiredValid = checkRequired([username, email, password, confirmPassword]);

    const isFormValid = isRequiredValid;
    const isAllValid = true;
     if(isFormValid){
        const isUsernameValid = checkUsername(username);
        const isEmailValid = checkEmail(email);
        const isPasswordValid = checkPassword(password);
        const isConfirmPasswordValid = checkConfirmPassword(password, confirmPassword);
        if(isUsernameValid === false) isAllValid = false;
        if(isEmailValid === false) isAllValid = false;
        if(isPasswordValid === false) isAllValid = false;
        if(isConfirmPasswordValid === false) isAllValid = false;
     }

    if(isAllValid){
        alert('Registration Successful!');
        form.reset();
        const formGroups = form.querySelectorAll('.form-group');
        formGroups.forEach(group => group.className = 'form-group');
    }

    
});


function checkUsername(input) {
    if (input.value.length < 3 || input.value.length > 15) {
        showError(input, 'Username must be between 3 and 15 characters');
        return false;
    }
    return true;
}
function checkEmail(input) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (!re.test(input.value)) {
        showError(input, 'Please enter a valid email');
        return false;
    }
    return true;
}
function checkPassword(input) {
    if (input.value.length < 6 || input.value.length > 20) {
        showError(input, 'Password must be between 6 and 20 characters');
        return false;
    }
    return true;
}
function checkConfirmPassword(password, confirmPassword) {
    if (password.value !== confirmPassword.value) {
        showError(confirmPassword, 'Passwords do not match');
        return false;
    }
    return true;
}
function checkRequired(inputArr) {
    let allValid = true;

    inputArr.forEach(element => {
        if (element.value.trim() === '') {
            showError(element, `${element.id.charAt(0).toUpperCase() + element.id.slice(1)} is required`);
            allValid = false;
        }else{
            showSuccess(element);
        }
    });

    return allValid;
}


function showError(element, message) {
const formgroup = element.parentElement;
formgroup.className = 'form-group error';
const small = formgroup.querySelector('small');
small.textContent = message;
}

function showSuccess(element) {
const formgroup = element.parentElement;
formgroup.className = 'form-group success';
}
