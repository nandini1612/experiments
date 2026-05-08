function showMessage() {

  document.getElementById('message').innerText =
    'Good UI improves user satisfaction!';
}

document
  .getElementById('contactForm')

  .addEventListener('submit', function (e) {

    e.preventDefault();

    alert('Form Submitted Successfully!');
  });