
let sectionsName = document.querySelectorAll('.header .container ul li a');
let skills_section = document.querySelector('.skills')
let progresses_content = document.querySelectorAll('.skills .container .technical .skill .progress')
let progress_spans = document.querySelectorAll('.skills .container .technical .skill .progress span')
let myBar = document.querySelector('.my-bar')
let my_ul = document.querySelector('.header .container ul')
let my_lis = document.querySelectorAll('.header .container ul li')
let remove = document.querySelector('.remove')
let body = document.querySelector('body')

window.onscroll = function () {
    if (window.scrollY >= skills_section.offsetTop - 200) {
        progresses_content.forEach(progress_content => {

            progress_content.style.transform = 'scaleX(1)';
        });

        progress_spans.forEach(progress_span => {

            progress_span.style.transform = 'scaleX(1)';
        });
    }
}

myBar.addEventListener('click', function () {
    my_ul.style.left = '-70px'
    myBar.style.transform = 'rotate(90deg)'
})

remove.addEventListener('click', function () {
    my_ul.style.left = '-450px'
    myBar.style.transform = 'rotate(0deg)'
})


my_lis.forEach(my_li => {
    my_li.addEventListener('click', function () {
        my_ul.style.left = '-450px'
        myBar.style.transform = 'rotate(0deg)'
    })
});

