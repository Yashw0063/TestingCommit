function changeColor(){
    let colorValue=document.querySelector("#colorInput").value
    let paragraph=document.querySelector(".messageForDisplaying");
    paragraph.style.backgroundColor=colorValue;
    paragraph.style.color=colorValue;
    
}