
const btn = document.querySelector("#generate");
const input = document.querySelector("#prompt");
const image = document.querySelector("#resultImage");

btn.addEventListener("click", generateImage);

function generateImage(){
let prompt = input.value;

if(prompt === ""){
alert("Please enter prompt");
return;
}

image.src="https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt);

}

