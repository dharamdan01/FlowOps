// Tab navigation links
const links = document.querySelectorAll(".tab-link");

// Pages corresponding to tabs
const pages = document.querySelectorAll(".page");

// Action buttons
const deleteBtn = document.querySelectorAll('.delete-btn');
const editBtns = document.querySelectorAll('.edit-btn');

// Table rows
const rows = document.querySelectorAll('.row');

// Pagination container
const pagination = document.querySelector('.admin-pagination');

// Message alert
const message = document.getElementById('message');

// Logout button
const logoutBtn = document.querySelector('.logout');

// Pagination buttons
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

// Task filter radio/checkbox inputs
const filterTasks = document.querySelectorAll('.task-filter input');

// Temporary storage for edit values
let values = [], oldEmail;

const beforeEcllipse = document.querySelector(".before-eclipse");
const afterEcllipse = document.querySelector(".after-eclipse");

/* ===========================
   SKELETON LOADERS
   =========================== */

const userSkeleton = document.getElementById("users-skeleton");
const userContent = document.getElementById("users-content");

const tasksSkeleton = document.getElementById("tasks-skeleton");
const tasksContent = document.getElementById("tasks-content");

/* ===========================
   PAGE LOAD HANDLING
   =========================== */

window.addEventListener("DOMContentLoaded", () => {
    debugger;


    // If page is loaded with filter parameter
    if (window.location.href.includes('filter')) {
        debugger;

        // Set checked filter based on URL
        filterTasks.forEach((task) => {
            if (window.location.href.split("=")[1] == task.id) {
                filterTasks.forEach((task) => task.removeAttribute("checked"));
                task.setAttribute("checked", "true");
            }
        });

        // Activate tasks tab
        links.forEach(l => l.classList.remove("active"));
        links.forEach((l) => {
            if (l.dataset.target == 'tasks-page') {
                pages.forEach((p) => {
                    if (p.id == l.dataset.target) {
                        pages.forEach((p) => p.classList.remove('active'));
                        p.classList.add("active");
                    }
                });
            }
        });

        // Hide skeleton and show tasks
        setTimeout(() => {
            tasksSkeleton.style.display = 'none';
        }, 600);

        setTimeout(() => {
            tasksContent.classList.remove('hidden');
            tasksContent.classList.add('fade-in');
        }, 600);
    } 
    // Default users page
    else {
        setTimeout(() => {
            userSkeleton.style.display = 'none';
        }, 600);

        setTimeout(() => {
            userContent.classList.remove('hidden');
            userContent.classList.add('fade-in');
        }, 600);
    }
});

// Multiple Pagination Handling Logic


/* ===========================
   TASK FILTER CLICK
   =========================== */

filterTasks.forEach((element) => {
    element.addEventListener("click", () => {
        window.location.href = `/admin?filter=${element.id}`;
    });
});

/* ===========================
   TAB SWITCHING LOGIC
   =========================== */

links?.forEach((link) => {
    link.addEventListener("click", () => {

        // Tasks tab click
        if (link.dataset.target == 'tasks-page') {
            pagination.style.display = 'none';

            setTimeout(() => {
                tasksSkeleton.style.display = 'none';
            }, 600);

            setTimeout(() => {
                tasksContent.classList.remove('hidden');
                tasksContent.classList.add('fade-in');
            }, 600);
        }
        // Users tab click
        else if (link.dataset.target == 'users-page') {
            window.location.href = '/admin';
        }

        // Active tab UI handling
        links.forEach(l => l.classList.remove("active-tab"));
        link.classList.add("active-tab");

        pages.forEach(p => p.classList.remove("active"));
        document.getElementById(link.dataset.target).classList.add("active");
    });
});

/* ===========================
   MESSAGE AUTO HIDE
   =========================== */

if (message) {
    message.style.color = 'red';

    setTimeout(() => {
        message.style.display = 'none';

        if (window.location.href.includes("filter")) {
            window.location.href = '/admin?filter=all';
        } else {
            window.location.href = '/admin';
        }
    }, 2000);
}

/* ===========================
   PAGINATION LOGIC
   =========================== */

const paginationChildren = [...pagination?.children];



// Filter numeric pagination buttons
const filterPaginationNumbers = paginationChildren.filter(
    (element) =>
        !element.classList.contains("next") &&
    !element.classList.contains('prev')
);


// Activate first page 
let activePage = filterPaginationNumbers.find((page) => page.classList.contains("active"));
if(activePage == undefined)
{
    filterPaginationNumbers[0].classList.add("active");
}
else if(filterPaginationNumbers.length > 9)
{
    activePage = parseInt(activePage.innerText)
    const filterValues = [];
    const start = Math.max(activePage -2, 2);
    const end = Math.min(activePage + 2, filterPaginationNumbers.length - 1);
    if(start > 2)
    {
        // beforeEcllipse.style.display = 'block';
    }
    if(end < filterPaginationNumbers.length - 1)
    {
        // afterEcllipse.style.display = 'block';
    }
    for(let i = start; i <= end; i++)
    {
        filterValues.push(i);
    }
    console.log(filterValues);
    const filterPages = filterPaginationNumbers.filter((page) => page.classList.contains("filter-page"));
    filterPages.forEach((page, i) => {
        if(i >= filterValues.length)
        {
            page.remove();
        }
    })
    
    filterValues.forEach((value, i) => {
        debugger;
        filterPages[i].innerText = value;
        filterPages[i].href = `http://localhost:5001/admin?page=${value}`;
    })
}

    

// Hide next button if limit reached
if (filterPaginationNumbers.length < nextBtn?.href.split("=")[1]) {
    nextBtn.style.display = 'none';
}

// Pagination click handling
filterPaginationNumbers.forEach((element) => {
    element.addEventListener("click", (e) => {
        e.preventDefault();
            filterPaginationNumbers.forEach((page) => page.classList.remove('active'));
            element.classList.add('active');
            window.location.href = element.href;
    });
});

/* ===========================
   EDIT & SAVE USER HANDLING
   =========================== */

editBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();

        // EDIT MODE
        if (btn.innerText == 'Edit') {
            const btnRow = btn.parentElement.parentElement;
            btnRow.classList.add('active');

            // Disable delete button
            btn.nextElementSibling.setAttribute("disabled", "true");
            btn.nextElementSibling.style.cursor = 'not-allowed';

            let activeRows = [...rows].filter(
                (row) => !row.classList.contains("active")
            );

            const children = [...btnRow.children];

            // Replace text with input fields
            children.forEach((element, i) => {
                debugger;

                if (element.classList.contains("name")) {
                    values[i] = element.innerText;
                    element.innerHTML = `<input type="text" required value="${element.innerText}" maxLength="10" id="user-edit"/>`;
                }
                else if (element.classList.contains('email')) {
                    oldEmail = element.innerText;
                    values[i] = element.innerText;
                    element.innerHTML = `<input type="email" required value="${element.innerText}" maxLength="20" id="email-edit" />`;
                }
                else if (element.classList.contains('password')) {
                    values[i] = element.innerText;
                    element.innerHTML = `<input type="password" required value="${element.innerText}" maxLength="16" id="password-edit" />`;
                }
                else if (element.classList.contains('btn-div')) {
                    element.children[0].innerText = 'Save';
                }
            });

            // Track input changes
            children.forEach((element, i) => {
                element.addEventListener('input', (e) => {
                    values[i] = e.target.value;
                });
            });

            // Disable other active rows
            if (activeRows.length > 0) {
                userValidationControl(activeRows);
            }
        }

        // SAVE MODE
        else if (btn.innerText == 'Save') {
            btn.nextElementSibling.setAttribute("disabled", "false");
            btn.nextElementSibling.style.cursor = 'pointer';

            if (values.length != 0) {
                if (values[1] == '' || values[2] == '' || values[3] == '') {
                    alert('all fields is required');
                } 
                else {
                    if (
                        values[1].length < 6 ||
                        !isNameStartingWithLetter(values[1]) ||
                        (returnValue(values[1]) || values[1].includes("@")) ||
                        !smallCaseValidation(values[1]) ||
                        upperCaseValidation(values[1])
                    ) {
                        alert('Username is invalid');
                    } 
                    else if (
                        values[2].length < 16 ||
                        !isNameStartingWithLetter(values[2]) ||
                        returnValue(values[2]) ||
                        !smallCaseValidation(values[2]) ||
                        upperCaseValidation(values[2]) ||
                        !values[2].includes("@gmail.com") ||
                        values[2].includes(" ")
                    ) {
                        alert('email is incorrect');
                    } 
                    else if (
                        values[3].length < 8 ||
                        (!values[2].includes("@") && !returnValue(values[3])) ||
                        !smallCaseValidation(values[3]) ||
                        !upperCaseValidation(values[3]) ||
                        !numberValidation(values[3])
                    ) {
                        alert('password is incorrect');
                    } 
                    else {
                        debugger;
                        const encoded = encodeURIComponent(
                            JSON.stringify({
                                id: btn.value,
                                name: values[1],
                                email: { oldEmail: oldEmail, newEmail: values[2] },
                                password: values[3]
                            })
                        );

                        window.location.href = `/user/update/${encoded}`;
                    }
                }
            }
        }
    });
});

/* ===========================
   DELETE USER
   =========================== */

if (deleteBtn) {
    deleteBtn.forEach((btn) => {
        btn.addEventListener('click', () => {
            if (confirm("Are you sure?")) {
                window.location.href = `/user/delete/${btn.value}`;
            }
        });
    });
}

/* ===========================
   LOGOUT
   =========================== */

if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        window.location.href = `/logout`;
    });
}

/* ===========================
   HELPER FUNCTIONS
   =========================== */

// Disable editing on other rows
function userValidationControl(activeRows) {
    activeRows.forEach((row) => {
        const children = [...row.children];
        children.forEach((element) => {
            if (
                element.classList.contains("name") ||
                element.classList.contains('email') ||
                element.classList.contains('password')
            ) {
                element.innerHTML = element.innerText;
            }
            else if (element.classList.contains('btn-div')) {
                element.children[0].style.display = 'none';
                element.children[1].style.display = 'none';
            }
        });
    });
}

// Check if string starts with lowercase letter
function isNameStartingWithLetter(str) {
    const abc = [
        'a','b','c','d','e','f','g','h','i','j',
        'k','l','m','n','o','p','q','r','s','t',
        'u','v','w','x','y','z'
    ];
    return abc.some(char => str.startsWith(char));
}

// Check forbidden characters
function returnValue(str) {
    const forbidden = [
        "!", "#", "$", "%", "^", "&", "*",
        "(", ")", "_", "+", "-", "=", "{", "}",
        "[", "]", "|", "\\", ":", ";", "\"", "'",
        "<", ">", ",", "?", "/", "~"
    ];
    return forbidden.some(char => str.includes(char));
}

// Check lowercase letters
function smallCaseValidation(str) {
    const abc = [
        'a','b','c','d','e','f','g','h','i','j',
        'k','l','m','n','o','p','q','r','s','t',
        'u','v','w','x','y','z'
    ];
    return abc.some(char => str.includes(char));
}

// Check uppercase letters
function upperCaseValidation(str) {
    const ABC = [
        'A','B','C','D','E','F','G','H','I','J',
        'K','L','M','N','O','P','Q','R','S','T',
        'U','V','W','X','Y','Z'
    ];
    return ABC.some(char => str.includes(char));
}

// Check numbers
function numberValidation(str) {
    const numbers = ['0','1','2','3','4','5','6','7','8','9'];
    return numbers.some(char => str.includes(char));
}
