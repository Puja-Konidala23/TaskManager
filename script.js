let main=document.querySelector(".container");
let inp=document.querySelector(".in").value;
function display()
{
    let inp=document.querySelector(".in").value;
    main.innerHTML+=`<div>
    <p class="v">${inp}</p> 
    <button  class="b" onclick="deletetask(this)"> Delete the task </button></div>`
}
function deletetask(button)
{
    button.parentElement.remove();

}
