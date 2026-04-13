
let myImage = document.querySelector("img");

myImage.onclick = function () {
  let mySrc = myImage.getAttribute("src");
  if (mySrc === "images/firefox-icon.png") {
    myImage.setAttribute("src", "images/google-icon.png");
  } else {
    myImage.setAttribute("src", "images/firefox-icon.png");
  }
};


let myHeading = document.querySelector("h1");

myHeading.onclick = function () {
  
  let currentName = localStorage.getItem("name")
    ? ", " + localStorage.getItem("name")
    : "";

  if (myHeading.innerHTML.includes("Mozilla")) {
    myHeading.innerHTML = "Google is awesome" + currentName;
    myHeading.style.color = "#EA4335"; 
  } else {
    myHeading.innerHTML = "Mozilla is cool" + currentName;
    myHeading.style.color = "#00539F"; 
  }
};


let myHtml = document.querySelector("html");

myHtml.onclick = function (event) {
  
  if (event.target === myHtml) {
    myHtml.classList.toggle("google-background");
  }
};


let myButton = document.querySelector("button");

function setUserName() {
  let myName = prompt("Please enter your name.");
  if (!myName) {
    setUserName();
  } else {
    localStorage.setItem("name", myName);


    if (myHeading.innerHTML.includes("Google")) {
      myHeading.innerHTML = "Google is awesome, " + myName;
    } else {
      myHeading.innerHTML = "Mozilla is cool, " + myName;
    }
  }
}

if (!localStorage.getItem("name")) {
  setUserName();
} else {
  let storedName = localStorage.getItem("name");
  
  myHeading.innerHTML = "Mozilla is cool, " + storedName;
}

myButton.onclick = function () {
  setUserName();
};
