// Small scripts for the prayer site
document.addEventListener('DOMContentLoaded', function(){
const year = document.getElementById('year');
if(year) year.textContent = new Date().getFullYear();


// Smooth scroll for nav links
document.querySelectorAll('a.nav-link').forEach(a => {
a.addEventListener('click', function(e){
const href = this.getAttribute('href');
if(href && href.startsWith('#')){
e.preventDefault();
document.querySelector(href).scrollIntoView({behavior:'smooth'});
if(window.innerWidth < 992){
const bsCollapse = document.querySelector('.navbar-collapse');
if(bsCollapse && bsCollapse.classList.contains('show')){
new bootstrap.Collapse(bsCollapse).hide();
}
}
}
});
});
});