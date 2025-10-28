let form = document.querySelector('form');

form.addEventListener('submit', (e) => {

    e.preventDefault();
    let fName = document.getElementById('fn');
    let lName = document.getElementById('ln');
    let Email = document.getElementById('em');
    let Password = document.getElementById('pw');
    let confirmpassword = document.getElementById('cw');

    let firstError = document.getElementById('fError');
    let lastError = document.getElementById('lError');
    let mailError = document.getElementById('mError');
    let passwordError = document.getElementById('pError');
    let ConfirmError = document.getElementById('cError');

    firstError.textContent = "";
    lastError.textContent = "";
    mailError.textContent = "";
    passwordError.textContent = "";
    ConfirmError.textContent = "";

    let valid = true;

    // First Name validation 
    let firstValue = fName.value.trim();
    if (!firstValue) {
        firstError.textContent = " Cannot br ementy";
        valid = false;
    }
    else if (firstValue.length < 2 || firstValue.length > 20) {
        firstError.textContent = " length should in 2-20 characters ";
        valid = false;
    }
    else if (!/[A-Z]/.test(firstValue) || !/[a-z]/.test(firstValue)) {
        firstError.textContent = "Must contain Upper,Lower case";
        valid = false;
    }


    // Lastname validation

    let LastValue = lName.value.trim();
    if (!LastValue) {
        lastError.textContent = " Cannot br ementy";
        valid = false;
    }
    else if (LastValue.length < 2 || LastValue.length > 20) {
        lastError.textContent = " length should in 2-20 characters ";
        valid = false;
    }
    else if (!/[A-Za-z]/.test(LastValue) || !/[a-z]/.test(LastValue)) {
        lastError.textContent = "Must contain Upper,Lower case";
        valid = false;
    }

    // Email validation
    let emailValue = Email.value.trim();
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValue) {
        mailError.textContent('Cannot be ementy');
        valid = false;
    }
    else if (!emailPattern.test(emailValue)) {
        mailError.textContent = "Enter thevalid email";
        valid = false;
    }

    // Password validation
    let passValue = Password.value.trim();
    if (!passValue) {
        passwordError.textContent = " Cannot be ementy";
        valid = false;
    }
    else if (passValue.length < 2 || passValue.length > 20) {
        passwordError.textContent = " length should in 2-20 characters ";
        valid = false;
    }
    else if (!/[A-Z]/.test(passValue) || !/[a-z]/.test(passValue) || !/[0-9]/.test(passValue) || !/[!@#$%^&*(),.?]/.test(passValue)) {
        passwordError.textContent = "Must contain Upper,Lower case";
        valid = false;
    }

    // confirm Password

    let confirmvalue = confirmpassword.value.trim();
    if (!confirmvalue) {
        ConfirmError.textContent = " cannot be ementy";
        valid = false;
    }
    else if (passValue !== confirmvalue) {
        ConfirmError.textContent = "password must match";
        valid = false;
    }

    // To store the data in localStorage
    if (valid) {
        let existingData = JSON.parse(localStorage.getItem('signupData'));
        if (!Array.isArray(existingData)) {
            existingData = [];
        }
        let userData = {
            firstName: fName.value,
            lastName: lName.value,
            Email: Email.value,
            Password: Password.value,
            confirmpassword: confirmpassword.value

        }

        existingData.push(userData);
        localStorage.setItem('signupData', JSON.stringify(existingData));
        alert('signup is Succesfull');
         window.location.href="login1.html";

    }

})
