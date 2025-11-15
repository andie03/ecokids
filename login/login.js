
function setFullHeight() {
    document.body.style.height = `${window.innerHeight}px`;
}
setFullHeight();
window.addEventListener('resize', setFullHeight);


document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    
    const name = document.getElementById('username').value.trim();

   
    const gender = document.querySelector('input[name="gender"]:checked').value;

    
    localStorage.setItem('playerName', name);
    localStorage.setItem('playerGender', gender);

   
    window.location.href = `../how to play/howtoplay.html?name=${encodeURIComponent(name)}`;
});
