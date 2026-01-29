  const message = document.querySelector('.alert');
  const updatePassword = document.getElementById('update-password');
  const currentPassword = document.getElementById('current-password');
  const newPassword = document.getElementById('new-password');
  const confirmPassword = document.getElementById('confirm-password');
  const localsUsername = document.getElementById('locals-username');
  const localsPassword = document.getElementById('locals-password');
  
  if(message)
  {
    if(message.innerText == `Your ${localsUsername?.innerText || localsPassword?.innerText} has been changed successfully.`)
    {
        message.style.backgroundColor = 'green';
        message.style.color = 'white';
        setTimeout(() => {
            message.style.display = 'none';
            window.location.href = '/admin';
        }, 2000)
    }
    else
    {
        setTimeout(() => {
            message.style.display = 'none';
        }, 2000)
    }
  }