const bgToggle = document.getElementById('dark-mode');
const body = document.body;
const nav = document.getElementById('navbar');
const input = document.getElementById('user-Input');
const search = document.getElementById('user-Input-btn');

function toggleMode(){
  body.classList.toggle('bg-black');
  body.classList.toggle('bg-blue-100');

  if(body.classList.contains('bg-black')){
    nav.style.color = 'white';
  } else{
    nav.style.color = 'black';
  }
}

function getSearch () {
  let output = input.value;
  if (output.trim() == "") {
    alert('Please enter a username');
  } else{
    console.log(output);
    input.value = '';
  }
  
  
}

search.addEventListener('click', getSearch)
bgToggle.addEventListener('click', toggleMode)