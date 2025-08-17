//we will create everyting in this file of html without touching HTML code

let div1 = document.createElement("div");
// document.querySelector(div1.setAttribute(".class"));
div1.innerHTML="hellow world";
div1.style.height="200px";
div1.style.width="100px";
div1.style.backgroundColor="blue";
div1.style.color="white";
div1.style.marginLeft="10px";
div1.style.paddingLeft="5px";
div1.style.border="1px solid black";
document.body.append(div1);

//now we will create a button which we can append prepend or add in start or in end

let newBtn=document.createElement("button");
newBtn.innerText="click me!";
newBtn.style.backgroundColor="dodgerblue";
newBtn.style.coloe="white";
newBtn.style.marginTop="100px";

div1.append(newBtn);  //we append this button in the div which we give margin on top of 100px

