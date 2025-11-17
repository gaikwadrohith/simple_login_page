const nameInput = document.getElementById('inp');
const nameError = document.getElementById('nameError')
const emailInput = document.getElementById('em');
const pwdInput = document.getElementById('pwd');
const button = document.getElementById('btn');
const pwdError = document.getElementById('pwdError')
function checkName (a,b,c)
{
    let x = a.value.length
    if (x < b)
    {
        c.textContent = `Set strong password, Please Enter minimum ${b} characters..!`
    }
    else
    {
        c.textContent = ''
    }
}
nameInput.addEventListener('input', ()=>checkName(nameInput,6,nameError))

pwdInput.addEventListener('input', () => checkName(pwdInput,8, pwdError))

const iconButton = document.getElementById("eyebtn")
iconButton.addEventListener('click', () =>
{
    if (pwdInput.type == "password")
    {
        pwdInput.type = "text"
        iconButton.classList.remove("bi-eye");
        iconButton.classList.add("bi-eye-slash")
    }
    else
    {
        pwdInput.type = "password"
        iconButton.classList.remove("bi-eye-slash")
        iconButton.classList.add("bi-eye")
    }
})
nameInput.addEventListener('input', () =>
{
    let reg = /^[A-Za-z@]{6,}$/
    if (!(reg.test(nameInput.value)))
    {
        nameError.textContent= "Please enter valid name..!"
    }
})