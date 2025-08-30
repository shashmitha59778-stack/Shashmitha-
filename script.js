// Animate skill bars on load

window.onload = () => {

  document.querySelectorAll('.bar span').forEach(bar => {

    let width = bar.style.width;

    bar.style.width = '0';

    setTimeout(() => {

      bar.style.width = width;

    }, 200);

  });

};