
try{
    let myForm = document.querySelector('#myForm');
    let myName = document.querySelector('#name');
    let myEmail = document.querySelector('#email');
    let message = document.querySelector('#message');
    //let confirmMessage = document.querySelector('.confirmMessage');
    if(myForm){
    myForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        
        const formBody = {
            name:myName.value,
            email:myEmail.value,
            message:message.value
        };
        

    
        const requestHeaders = {
            "Content-Type" : "application/json"
        };
        fetch('/contact', {
            method: 'POST',
            headers: requestHeaders,
            body: JSON.stringify(formBody)
        })
        .then(response => response.json())
        .then((responsedata) => {
            console.log("reidrect url is:",responsedata.redirect);
            window.location.href = responsedata.redirect;
            
    
        });
    


    });
    }
   
}
    catch(err){
    console.log(err.name);
}
const goalButton = document.getElementById("goalButton");
try{
    const settingsButton = document.getElementById("settingsButton");
    const accessibilityPanel = document.getElementById("accessibilityPanel");

    settingsButton.addEventListener("click", function() {

        accessibilityPanel.hidden = !accessibilityPanel.hidden;

        settingsButton.setAttribute(
            "aria-expanded",
            !accessibilityPanel.hidden
        );

    });
    let increaseText = document.getElementById("increaseText");
    let decreaseText = document.getElementById("decreaseText");
    let darkMode = document.getElementById("darkMode");
    let highContrast = document.getElementById("highContrast");
    let reset = document.getElementById("reset");
    let textSize = 16;
    increaseText.addEventListener("click",()=>{
        changeTextSize("increase");
    });

    decreaseText.addEventListener("click",()=> {
        changeTextSize("decrease");
    });

    darkMode.addEventListener("click", ()=> {
        changeColour("dark");
    });

    highContrast.addEventListener("click", ()=>{
        changeColour("contrast");
    });

    reset.addEventListener("click", ()=>{
        resetSettings();
    });
    

    function changeTextSize(action) {

        if (action === "increase") {
            textSize += 2;
        }

        if (action === "decrease" && textSize > 10) {
            textSize -= 2;
        }

        document.body.style.fontSize = textSize + "px";
    }

    function changeColour(mode) {

        if (mode === "contrast") {
            document.body.style.backgroundColor = "black";
            document.body.style.color = "yellow";
        }

        if (mode === "dark") {
            document.body.style.backgroundColor = "#222";
            document.body.style.color = "white";
        }
    }

    function resetSettings() {
        textSize = 16;
        document.body.style.fontSize = "16px";
        document.body.style.backgroundColor = "";
        document.body.style.color = "";
    }
}
    catch(err){
    console.log(err.name);
}

//Hamburger 
document.addEventListener("DOMContentLoaded", function() {
    const icon = document.getElementById("icon");
    const navList = document.querySelector("nav ul");

    if (icon && navList) {
        icon.addEventListener("click", function() {
            navList.classList.toggle("shownav");
        });
    }
});