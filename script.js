const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/", "Ç", "ç"];

//Total de caracteres que vai ter a senha
let passwordLength = 15

//Buscando o botão de "gerar senha" e o "painel da senha" no HTML
const generateBtn = document.getElementById("generate-btn")
const passEl = document.getElementById("pass-el")
const copyBtn = document.getElementById("copy-btn")

//Lendo a lista/ARRAY "const characters = ..."
function getRandomCharacter() {
    let randomChar = Math.floor(Math.random() * characters.length)
    return characters[randomChar]
}

//Fazendo o botão "gerar senha" funcionar
generateBtn.addEventListener("click", function() {
    //Variavel onde a senha gerada vai ficar "armazenada"
    let randomPassword = ""
    //Loop para os caracteres serem buscados de forma aleatoria
    for (let i = 0; i < passwordLength; i++) {
        randomPassword += getRandomCharacter()
    }
    //Fazendo a senha gerada aparecer no "painel da senha"
    passEl.textContent = randomPassword
})

//Fazendo o botão "copiar" funcionar
copyBtn.addEventListener("click", function(){
    randomPassword = passEl.innerText;

    if (!randomPassword || randomPassword.trim() === "") {
        alert("Error copying text!");
    } else {
        navigator.clipboard.writeText(randomPassword)
        .then(() => {
            alert("Copied text!");
        })

        .catch(err => {
                console.error("Failed to copy: ", err);
                alert("Error copying text!");
            });
    }
})
