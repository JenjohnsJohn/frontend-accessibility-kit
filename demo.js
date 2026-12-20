const trigger=document.querySelector('#open');
const modal=document.querySelector('#details');
trigger.onclick=()=>modal.showModal();
modal.onclose=()=>trigger.focus();
