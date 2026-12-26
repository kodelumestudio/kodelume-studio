document.querySelectorAll('form[data-demo]').forEach(form=>{
  const status=form.querySelector('[role=status]');
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(!form.reportValidity()) return;
    form.reset();
    status.textContent='Thank you! This was a demonstration only. No data has been sent.';
  });
  form.querySelectorAll('input[type=date]').forEach(input=>{
    const d=new Date();input.min=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
  });
});
document.querySelectorAll('img').forEach(img=>img.addEventListener('error',()=>{img.hidden=true;}));
