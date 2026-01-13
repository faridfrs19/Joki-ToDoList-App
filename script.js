// Ambil elemen HTML yang diperlukan
const todoForm = document.getElementById("todoForm");
const taskInput = document.getElementById("taskInput");
const errorMsg = document.getElementById("errorMsg");
const todoList = document.getElementById("todoList");
const totalCountEl = document.getElementById("totalCount");
const doneCountEl = document.getElementById("doneCount");

// Menyimpan data todo di memori (tanpa database)
let todos = [];
let nextId = 1;

// Menampilkan pesan error (atau mengosongkan)
function setError(message) {
  errorMsg.textContent = message || "";
}

// Rapikan teks: hapus spasi depan/belakang + spasi ganda
function normalizeText(text) {
  return text.trim().replace(/\s+/g, " ");
}

// Update counter total dan selesai
function updateCounters() {
  const total = todos.length;
  const done = todos.filter((t) => t.done).length;

  totalCountEl.textContent = String(total);
  doneCountEl.textContent = String(done);
}

// Membuat 1 item tugas (li) untuk ditampilkan ke halaman
function createTodoElement(todo) {
  const li = document.createElement("li");
  li.className = "item" + (todo.done ? " done" : "");

  // Checkbox selesai
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = todo.done;

  // Teks tugas
  const title = document.createElement("span");
  title.className = "title";
  title.textContent = todo.text;

  // Tombol hapus
  const delBtn = document.createElement("button");
  delBtn.className = "deleteBtn";
  delBtn.type = "button";
  delBtn.textContent = "Hapus";

  // Event: saat checkbox diklik
  checkbox.addEventListener("change", () => {
    todo.done = checkbox.checked;
    li.classList.toggle("done", todo.done);
    updateCounters();
  });

  // Event: saat tombol hapus diklik
  delBtn.addEventListener("click", () => {
    todos = todos.filter((t) => t.id !== todo.id); // hapus dari array
    li.remove(); // hapus dari tampilan
    updateCounters();
  });

  li.appendChild(checkbox);
  li.appendChild(title);
  li.appendChild(delBtn);

  return li;
}

// Menambahkan todo ke tampilan (DOM)
function renderTodo(todo) {
  const el = createTodoElement(todo);
  todoList.appendChild(el);
  updateCounters();
}

// Ketika form disubmit (klik Tambah atau Enter)
todoForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const text = normalizeText(taskInput.value);

  // Validasi input tidak boleh kosong
  if (!text) {
    setError("Nama tugas tidak boleh kosong.");
    taskInput.focus();
    return;
  }

  setError("");

  // Buat objek todo baru
  const todo = {
    id: nextId++,
    text: text,
    done: false,
  };

  // Simpan ke array dan tampilkan
  todos.push(todo);
  renderTodo(todo);

  // Reset input
  taskInput.value = "";
  taskInput.focus();
});
