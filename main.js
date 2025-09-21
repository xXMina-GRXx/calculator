
let math = document.getElementById("math");
let res = document.getElementById("res");

function rmlast(){
    let rm = math.innerText;
    math.innerText=rm.slice(0,-1)
};
function clear(){
    document.getElementById("math").innerText = "";
    document.getElementById("res").innerText = "";

};
function result(){
  try {
    let res = eval(math.innerText);
    document.getElementById("res").innerText = res;
  } catch (e) {
    document.getElementById("res").innerText = "syntax error";
  }
};

document
    .getElementById("buttonContainer")
    .addEventListener("click", function (e) {
      if (e.target.tagName === "BUTTON") {
        if(e.target.textContent==="x"){
            math.innerText +="*";
        }else if(e.target.textContent==="C"){
            rmlast();
        }else if(e.target.textContent==="÷"){
            math.innerText +="/";
        }else if(e.target.textContent==="CE"){
            clear();
        }else if(e.target.textContent==="="){
            result()
        }
        else{
            math.innerText += e.target.textContent;
        }
        // math.innerText += e.target.textContent;
      }
    });