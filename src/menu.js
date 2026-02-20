import image1 from "./images/img2.jpg";

function load_menu(){
    let h1 = document.createElement("h2")
    h1.innerText = "Here's the Menu for Brown's Breakfast Bar"

    let img1 = document.createElement('img');
    img1.src = image1;

    let cont = document.querySelector("#content");
    cont.append(h1);
    cont.append(img1);
}

export default load_menu;