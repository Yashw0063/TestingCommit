function changeHeading(){
    let name=document.getElementById("koibhilelo").value;
    console.log(name);
    let pass=document.getElementById("password").value;
    let heading=document.getElementById("heading");
    console.log(heading);
    heading.innerText="Hello : "+name +"Your pass is : "+ pass;
}