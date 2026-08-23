const lightbox = document.createElement("div")
lightbox.id = "lightbox"
document.body.appendChild(lightbox)
function initimages(){
const images = document.querySelectorAll('img')
var currentimg = null;
console.log(images)
images.forEach(image=>{
    console.log("the thing");
    image.addEventListener('click',e=>{
        
        lightbox.classList.add('active')
        currentimg = image;
        const img = document.createElement("img")
        img.src = image.src
        while (lightbox.firstChild){
            lightbox.removeChild(lightbox.firstChild)
        }
        lightbox.appendChild(img)        
    })
})
}
lightbox.addEventListener('click',e=>{
    if(e.target !== e.currentTarget) return
    lightbox.classList.remove('active')
})

document.addEventListener("keydown",(event)=>{
switch (event.key) {

    case "Escape": case "Backspace":
        lightbox.classList.remove('active')
        break;
    // case "ArrowLeft": case "a":
    //     left();
    //     break;
    // case "ArrowRight": case "d":
    //     right();
    //     break;
    default:
        break;
}})

// function left(){
//     if(lightbox.contains("active"))
//         console.log(currentimg);

// }
// function right(){
//     if(lightbox.contains("active"))
//         console.log(currentimg);
// }
console.log("images sohuld do the thing")