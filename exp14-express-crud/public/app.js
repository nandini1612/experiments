let editingUserId = null;

async function fetchUsers() {

  const response = await fetch('/api/users');

  const users = await response.json();

  const usersDiv = document.getElementById('users');

  usersDiv.innerHTML = '';

  users.forEach(user => {

    usersDiv.innerHTML += `
      <div class="user-card">

        <div>
          <h3>${user.name}</h3>
          <p>${user.email}</p>
        </div>

        <div class="actions">

          <button onclick="editUser(${user.id}, '${user.name}', '${user.email}')">
            Update
          </button>

          <button
            class="delete-btn"
            onclick="deleteUser(${user.id})"
          >
            Delete
          </button>

        </div>

      </div>
    `;
  });
}

async function addUser() {

  const name = document.getElementById('name').value;

  const email = document.getElementById('email').value;

  if (!name || !email) {

    alert('Please fill all fields');

    return;
  }

  if (editingUserId !== null) {

    await fetch(`/api/users/${editingUserId}`, {

      method: 'PUT',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        name,
        email
      })

    });

    editingUserId = null;

    document.getElementById('addBtn').innerText = 'Add User';

  } else {

    await fetch('/api/users', {

      method: 'POST',

      headers: {
        'Content-Type': 'application/json'
      },

      body: JSON.stringify({
        name,
        email
      })

    });
  }

  document.getElementById('name').value = '';
  document.getElementById('email').value = '';

  fetchUsers();
}

function editUser(id, name, email) {

  editingUserId = id;

  document.getElementById('name').value = name;

  document.getElementById('email').value = email;

  document.getElementById('addBtn').innerText = 'Update User';
}

async function deleteUser(id) {

  await fetch(`/api/users/${id}`, {
    method: 'DELETE'
  });

  fetchUsers();
}

fetchUsers();