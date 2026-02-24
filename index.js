const join=document.querySelector(".join");
const overlay=document.querySelector(".overlay");
const popup=document.querySelector(".popup");
const x=document.querySelector(".fa-x");
join.addEventListener("click",()=>{

    overlay.style.display="block";
    popup.style.top="50%";
});
x.addEventListener("click",()=>{
     popup.style.top="-50%";
overlay.style.display="none";
   
})