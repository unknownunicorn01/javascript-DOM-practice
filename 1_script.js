// console.log(window); //this will print the window in your javascript
// // window is not javascript object it is a browser object on which you html file is opened, mean which browser you are using that browser provide this
// window.console.log("hellow world");  // this is also work as console.log but window is a browser object so our javascript already know this and we dont have to specify this
// console.log(window.document);  //this will print your whoue code of your html
// console.dir(wondow.document); //this will print the object
// document.getElementsByTagName

let head = document.getElementById("#id").innerText;

document.getElementById("#id").innerText=head + " hellow world";  //by this we append hello world in heading
// for(let i=0; i<=3;i++){
//   document.querySelector("#box").innerText="file";
// }
let divs = document.querySelectorAll(".box");

// divs[0].innerText="unique value 1";
// divs[1].innerText="unique value 2";
// divs[2].innerText="unique value 3";
let idx=1;
for(div of divs){
   div.innerText=`unique value ${idx}`;
   idx++;
}