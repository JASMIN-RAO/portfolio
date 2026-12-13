
function filterProjects(category,button) {
    document.getElementById('grid').className='row filter-' + category;
    document.getElementById('#filter .active').classList.remove('active');
    button.classList.add('active');
}


function showDetails(button) {

const project = button.parentElement;

document.getElementById('modalTitle').textContent = project.querySelector('h5').textContent;

document.getElementById('modalImg').src = project.querySelector('img').src;

document.getElementById('modalDesc').textContent = button.dataset.desc;

}
const MY_EMAIL = 'your.email@example.com';
const form = document.getElementById('form');
const nameBox= document.getElementById('name');
const emailBox = document.getElementById('email');
const messageBox = document.getElementById('message');