const API_URL = 'http://localhost:3000';

async function loadTodos() {
  try {
    const res = await fetch(`${API_URL}/todos`);
    const todos = await res.json();
    const list = document.getElementById('todoList');
    list.innerHTML = todos.map(t => 
      `<li>✅ ${t.title} ${t.description ? '- ' + t.description : ''}</li>`
    ).join('');
  } catch (e) {
    console.error('Không kết nối được backend');
  }
}

document.getElementById('todoForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const title = document.getElementById('title').value.trim();
  const description = document.getElementById('desc').value.trim();

  if (!title) return alert('Vui lòng nhập tên công việc');

  await fetch(`${API_URL}/todos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title, description })
  });

  document.getElementById('title').value = '';
  document.getElementById('desc').value = '';
  loadTodos();
});

function showSection(section) {
  document.querySelectorAll('.section').forEach(s => s.classList.add('hidden'));
  document.getElementById(section).classList.remove('hidden');
  if (section === 'home') loadTodos();
}

// Load trang đầu tiên
showSection('home');