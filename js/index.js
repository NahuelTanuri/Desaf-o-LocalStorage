const input = document.getElementById("inputText");
const button = document.getElementById("buttonText");

button.addEventListener("click", function () {
  const texto = input.value;
  localStorage.setItem("dato", texto);
});
