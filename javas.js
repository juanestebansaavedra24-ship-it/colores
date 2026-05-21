let boton=document.getElementById("btn")
let color=document.getElementById("color")
let abajo=document.getElementById("abajo")
let arriba=document.getElementById("arriba")

function Hexa() {
    const letras = "0123456789ABCDEF";
    let color = "#";
    for(let i = 0; i < 6; i++){
        color += letras[Math.floor(Math.random() * 16)];
    }

    return color;
}

boton.addEventListener("click", () =>{
    let actual=abajo.style.background
    arriba.style.background=actual
    let colorabajo=Hexa()
    abajo.style.background=colorabajo
    color.textContent=colorabajo
})