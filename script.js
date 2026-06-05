let h1=document.querySelector("h1");
let add=document.getElementById("add");
let reset=document.getElementById("reset");
let sub=document.getElementById("sub");

add.addEventListener("click",function(){
    h1.textContent=Number(h1.textContent)+1;
    updateColor();
})

sub.addEventListener("click",function(){
    h1.textContent=Number(h1.textContent)-1;
    updateColor()

})

reset.addEventListener("click",function(){
    h1.textContent="0";
    h1.style.color="black";
})

function updateColor() {
    if (Number(h1.textContent) < 0) {
        h1.style.color = "red";
    } else {
        h1.style.color = "black";
    }
}

 