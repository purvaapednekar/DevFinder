const bgToggle = document.getElementById('dark-mode');
const body = document.body;
const nav = document.getElementById('navbar');
const input = document.getElementById('user-Input');
const search = document.getElementById('user-Input-btn');
const searchIn = document.getElementById('search');
const hero = document.getElementById('hero');
const count = document.getElementById('count');
const name = document.getElementById('name');
const pic = document.getElementById('profile-pic');
const username = document.getElementById('userName');
const joinDate = document.getElementById('join-date');
const bio = document.getElementById('bio');
const repo = document.getElementById('repo');
const follower = document.getElementById('followers');
const following = document.getElementById('following');
const locate = document.getElementById('location');
const link = document.getElementById('link');
const repoContainer = document.getElementById('repo-container');
const repository = document.getElementById('repositories');

function toggleMode() {
  body.classList.toggle('bg-black');
  body.classList.toggle('#540b0e');

  if (body.classList.contains('bg-black')) {
    nav.style.color = 'white';
  } else {
    nav.style.color = 'black';
  }

  const isDark = body.classList.contains('bg-black');

  searchIn.style.backgroundColor = isDark ? 'black' : '#540b0e';
  searchIn.style.color = isDark ? 'white' : '';
  searchIn.style.border = isDark ? '1px solid white' : '';

  hero.style.backgroundColor = isDark ? 'black' : '#540b0e';
  hero.style.color = isDark ? 'white' : '';
  hero.style.border = isDark ? '1px solid white' : '';

  count.style.backgroundColor = isDark ? 'black' : '';
  count.style.color = isDark ? 'white' : '';
  count.style.border = isDark ? '1px solid white' : '';

  repository.style.backgroundColor = isDark ? 'black' : '#540b0e';
  repository.style.color = isDark ? 'white' : '';
  repository.style.border = isDark ? '1px solid white' : '';

  let card = document.querySelectorAll('.repo-card');

  card.forEach(item => {
    item.style.backgroundColor = isDark ? 'black' : '#540b0e';
    item.style.color = isDark ? 'white' : '';
    item.style.border = isDark ? '1px solid green' : '1px solid #fff3b0';
    item.addEventListener('mouseenter', () => {
      item.style.boxShadow = isDark ? '0 5px 5px rgba(255,255,255,0.2)' : '';
    })

    item.addEventListener('mouseleave', () => {
      item.style.boxShadow = '';
    })
  })

}



function getSearch() {
  let output = input.value;
  if (output.trim() == "") {
    alert('Please enter a username');
    return;
  } else {
    console.log(output);
    input.value = '';
  }

  getData(output);

}


function getData(output) {
  let url = `https://api.github.com/users/${output}`;

  fetch(url)
    .then(response => response.json())
    .then(data => {
      console.log(data);
      name.innerText = data.name;
      pic.src = data.avatar_url;
      username.innerText = data.login;

      let date = new Date(data.created_at);
      joinDate.innerText = date.toDateString();

      if (data.bio == null) {
        bio.innerText = 'No bio yet'
      } else {
        bio.innerText = data.bio;
      }

      repo.innerText = data.public_repos;
      follower.innerText = data.followers;
      following.innerText = data.following;


      if (data.location == null) {
        locate.innerText = 'Not available';
      } else {
        locate.innerText = data.location;
      }

      link.href = data.html_url;
      link.innerText = data.html_url;
      link.target = '_blank';

      getRepo(output);


    })
    .catch(err => {
      console.log(err);
    })
}

async function getRepo(output) {
  let url = `https://api.github.com/users/${output}/repos`;
  let response = await fetch(url);

  const repos = await response.json();
  console.log(repos);

  repoContainer.innerHTML = '';

  repos.forEach(repo => {
    const card = document.createElement('div');
    card.className = `repo-card border border-[#fff3b0] p-5 rounded-xl shadow shadow-black m-5 hover:shadow-lg`

    card.innerHTML = `
      <h2 class='text-3xl'>${repo.name}</h2>
      <p>${repo.description || 'No description available'}</p>
      <p class='text-green-500'>Language : ${repo.language || 'Not specified'}</p>
      <p>⭐ ${repo.stargazers_count}</p>
      <a href = ${repo.html_url} target='_blank' class='text-blue-700 hover:underline'>View Repo</a>
      `

    repoContainer.appendChild(card);

  });

}


search.addEventListener('click', getSearch)
bgToggle.addEventListener('click', toggleMode)