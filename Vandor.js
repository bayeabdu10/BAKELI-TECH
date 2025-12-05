const program = document.querySelector('.program')

setInterval(() => {
    program.style.backgroundColor =
        program.style.backgroundColor === 'red' ? 'blue' : 'red'
}, 1000)

