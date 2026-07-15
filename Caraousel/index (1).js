let images = [
    "images/katzenfee50-tulip-3360748.jpg",
    "images/kimdaejeung-lantana-8037634.jpg",
    "images/marcelkessler-rose-4580386_1920.jpg",
    "images/congerdesign-flower-8006747_1920.jpg",
    "images/andreagibhardt-insect-7400456_1920.jpg"
]

let index = 0;

const slider = document.getElementById("slider");

document.getElementById("next").onclick = function(){
    index++;
    if(index >= images.length){
        index = 0;
    }
    slider.src = images[index];
}

document.getElementById("prev").onclick = function(){
    index--;
    if(index < 0){
        index = images.length - 1;
    }
    slider.src = images[index];
}
    
