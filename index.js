// 1. Grab the save-el paragrah and store it in a variable called saveEl
let countEl = document.getElementById("count-el")
let count = 0

function increment() {
    count += 1
    countEl.innerText = count
}
const saveText= document.getElementById("save-el")

console.log(saveText)
function save() {
    // 2. Create a variable that contains both the count and the dash separator, i.e. "12 - "
    
    let saveEl = count + " -";
    
    saveText.textContent += saveEl ;
    count = 0
     countEl.innerText = 0;
    console.log(count)
}


