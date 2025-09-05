const button = document.getElementById("buttonText");
const input = document.getElementById("inputText")

button.addEventListener("click", () => {
    localStorage.setItem("datum", input.value)
})