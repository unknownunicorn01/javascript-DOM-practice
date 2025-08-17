let para = document.querySelector(".para");
console.log(para.getAttribute(".para")); //it will return the attribute of this class
para.setAttribute("para",".para2"); //by this we change the class into another class

console.log(para.getAttribute(".para")); //now because the class is changed it will retuirn the value of that class