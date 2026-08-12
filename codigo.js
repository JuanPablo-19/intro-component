const $form = document.getElementById("formulario");
//imagenes de error
const $imgName = document.querySelector(".img-name");
const $imgLast = document.querySelector(".img-last");
const $imgEmail = document.querySelector(".img-email");
const $imgPassword = document.querySelector(".img-password");
//inputs
const $inputName = document.querySelector(".input-name");
const $inputLast = document.querySelector(".input-last");
const $inputEmail = document.querySelector(".input-email");
const $inputPassword = document.querySelector(".input-password");

//textos de error
const $nameError = document.querySelector(".error-name");
const $lastError = document.querySelector(".error-last");
const $emailError = document.querySelector(".error-email");
const $passwordError = document.querySelector(".error-password");


$form.addEventListener("submit", (e) => {
    e.preventDefault();
    if($inputName.value.trim() === ""){
        $nameError.style.display = "block";
        $imgName.style.display = "block";
        $inputName.style.marginBottom = 0;
    }
    if($inputLast.value.trim() === ""){
        $lastError.style.display = "block";
        $imgLast.style.display = "block";
        $inputLast.style.marginBottom = 0;
    }
    if($inputEmail.value.trim() === ""){
        $emailError.style.display = "block";
        $imgEmail.style.display = "block";
        $inputEmail.style.marginBottom = 0;
        $inputEmail.placeholder = "email@example.com";
        $inputEmail.classList.add("error-correo");
    }
    if($inputPassword.value.trim() === ""){
        $passwordError.style.display = "block";
        $imgPassword.style.display = "block";
        $inputPassword.style.marginBottom = 0;
    }
})