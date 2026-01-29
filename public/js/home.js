// Select the task form element
const form = document.querySelector('.add-task-form');

// Select all edit buttons in the document
const editBtnList = document.querySelectorAll('.edit-btn');

// Select all delete buttons in the document
const deleteBtnList = document.querySelectorAll('.delete-btn');

// Select the main task button (used for add/update)
const taskButton = document.querySelector('.task-button');

// Select any message element (for notifications)
const message = document.querySelector('.message');

// Select the logout button
const logoutBtn = document.getElementById('.logout-btn');

// tasks-list
const taskList = document.querySelectorAll(".task-item");

// more task btn
const moreTasksBtn = document.querySelector(".more-tasks-btn");
moreTasksBtn.style.display = 'none';

if(taskList.length > 3)
{
  taskList.forEach((task, i) => {
    if(i > 2)
    {
      task.style.display = 'none';
    }
  })
  moreTasksBtn.style.display = 'block';
}
moreTasksBtn.addEventListener("click", () => {
  if(moreTasksBtn.innerText == "View Less")
  {
    taskList.forEach((task, i) => {
    if(i > 2)
    {
      task.style.display = 'none';
    }
    moreTasksBtn.innerText = "View More";
  })
  }
  else {
    taskList.forEach((task, i) => {
        if(i > 2)
        {
          task.style.display = "flex";
        }
      })
    moreTasksBtn.innerText = "View Less";
}
});


    window.addEventListener('load', function() {
      // Small delay to show the skeleton effect
      setTimeout(function() {
        document.querySelector('.skeleton-tasks-wrapper').style.display = 'none';
        document.querySelector('.task-list').style.display = 'flex';
        
        document.querySelector('.skeleton-form').style.display = 'none';
        document.querySelector('.add-task-form').style.display = 'flex';
      }, 1500); // 500ms delay - adjust as needed
    });

// If a message exists, hide it after 2 seconds and redirect to home
if (message) {
  setTimeout(() => {
    message.style.display = 'none'; // Hide the message
    window.location.href = '/home'; // Redirect to home page
  }, 2000);
}


// Add click event listeners to all edit buttons
editBtnList.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const id = e.target.value; // Get task ID from button value
    window.location.href = `/home/edit/${id}`; // Redirect to edit page for that task
  });
});


// Configure the form action based on the task button's text
if (taskButton) {
  if (taskButton.innerText == 'Update the Task') {
    // Set form action to update task
    form.setAttribute('action', `/user/update-task/${taskButton.value}`);
    
    // Show the next sibling element (probably a cancel button)
    taskButton.nextElementSibling.style.display = 'block';
    
    // Add click event to redirect to home when next sibling is clicked
    taskButton.nextElementSibling.addEventListener("click", () => 
      window.location.href = '/home'
    );
  } else {
    // Set form action to add a new task
    form.setAttribute('action', `/user/add-task`);
  }
}


// Add click event listeners to all delete buttons
deleteBtnList.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const id = e.target.value; // Get task ID from button value
    window.location.href = `/user/delete-task/${id}`; // Redirect to delete route for that task
  });
});


// Add click event listener to logout button if it exists
if (logoutBtn) {
  logoutBtn.addEventListener('click', (e) => {
    window.location.href = '/logout'; // Redirect to logout
  });
}
