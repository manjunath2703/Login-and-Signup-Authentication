let form = document.getElementById("login-form");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  let email = document.getElementById("email");
  let password = document.getElementById("password");

  let emailError = document.getElementById('uError');
  let passError = document.getElementById('pError');

  emailError.textContent = "";
  passError.textContent = "";

  let valid = true;

  let EmailValue = email.value.trim();
  if (!EmailValue) {
    emailError.textContent = "Username cannot be empty";
    valid = false;
  }

  let passwordValue = password.value.trim();
  if (!passwordValue) {
    passError.textContent = "Password cannot be empty";
    valid = false;
  }
  else if (passwordValue.length < 2 || passwordValue.length > 15) {
    passError.textContent = "must be between 2 to 15 characters";
    valid = false;
  }
  else if (!/[A-Z]/.test(passwordValue) || !/[a-z]/.test(passwordValue) || !/[0-9]/.test(passwordValue)) {
    //checks if one upper case and one lower case and one number present or not
    passError.textContent = "must be one upper case and one lower case and one number present";
    valid = false;
  }

  if (valid) {
    let user = JSON.parse(localStorage.getItem('signupData'))
     if (!user) {
      user = [];
     }
    let userFound = user.find(u => u.Email == EmailValue && u.Password == passwordValue);

    if (userFound) {
      alert("Login Successful");
      window.location.href = "https://www.cult.fit/";
    } else {
      alert("Invalid credentials");
    }


  }
  function forgotPassword() {
  alert('Redirect to forgot password page');
}

function loginWithGoogle() {
  alert('Redirect to Google login page');
}

});