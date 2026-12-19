const memo=document.querySelector("#memo");
const saved=document.querySelector("#saved");
memo.value=localStorage.getItem("memo")||"";
memo.addEventListener("input",()=>{localStorage.setItem("memo",memo.value);saved.textContent="保存しました";});
let deferredPrompt;
window.addEventListener("beforeinstallprompt",(event)=>{event.preventDefault();deferredPrompt=event;const b=document.querySelector("#install-button");b.hidden=false;b.addEventListener("click",async()=>{deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;b.hidden=true;});});
if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js");}
