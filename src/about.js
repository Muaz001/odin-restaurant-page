
function load_about(){
    let h1 = document.createElement('h2');
    h1.innerText = "Welcome to the about section of Brown's Breakfast Bar";

        
    let cont = document.querySelector("#content");
    cont.append(h1);
}

export default load_about;