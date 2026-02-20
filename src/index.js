import load_home from "./home.js"
import load_menu from "./menu.js";
import load_about from "./about.js";

import "./home.css";

let btns = document.querySelectorAll('button');
let cont = document.querySelector("#content");

load_home();

btns.forEach(function (current_Value){
        current_Value.addEventListener("click", () => {
            if (current_Value.getAttribute("class") === "home"){
                // Removing the current html inside the content div
                cont.replaceChildren("");

                load_home();
            }
            else if(current_Value.getAttribute("class") === "menu"){
                cont.replaceChildren("");

                load_menu();
            }
            else if(current_Value.getAttribute("class") === "about"){
                cont.replaceChildren("");

                load_about();
            }
        })
})

