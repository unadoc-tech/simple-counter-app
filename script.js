console.log ("check if i am connected");

  
const INITIAL_VALUE = 0;
let count = INITIAL_VALUE;
const counterValue = document.getElementById("counterValue");
const stepInput = document.getElementById("stepInput");
const hint = document.getElementById("hint");

const decreaseBtn = document.getElementById("decreaseBtn");
const increaseBtn = document.getElementById("increaseBtn");
const resetBtn =  document.getElementById("resetBtn");

const saved = localStorage.getItem("counterValue");
if (saved !== null) {
  count =Number(saved);
}

function render(){
  counterValue.textContent = count;
  localStorage.setItem("counterValue", count);
}
  function getStep() {
    const step = Number (stepInput.value);
   
    return step > 0 ? step: 1;
  }
  
  increaseBtn.addEventListener("click",()=>{
  count = count + getStep();
  hint.textContent = "";
  render(); 

  
 } );

 decreaseBtn.addEventListener("click",()=>{
  count = count - getStep();
  if (count < 0 ){
    count = 0;
  hint.textContent =
  "Can't go below zero! because you're marking sessions and we canot  have negative sessions"
 
} else{
  hint.textContent = "";
}
  render(); 

  
 } );

   resetBtn.addEventListener("click",()=>{
  count = INITIAL_VALUE;
  hint.textContent = "";
  render(); 

  
 } );
 
 render
