const users = {
  batman: { password: "cavaleiro", role: "admin" },
  lucius: { password: "robo", role: "gestor" },
  alfred: { password: "confiança", role: "mordomo" }
};

function login() {
  const usernameInput = document.getElementById("username").value;
  const username = usernameInput.toLowerCase();
  const password = document.getElementById("password").value;

  if (users[username] && users[username].password === password) {
    const role = users[username].role;
    localStorage.setItem("user", JSON.stringify({ username, role }));
    showDashboard();
  } else {
    alert("Credenciais inválidas!");
  }
}

function logout() {
  localStorage.removeItem("user");
  // Remove todas as classes de fundo relacionadas ao login e usuários
  document.body.classList.remove("logged-in", "batman-bg", "alfred-bg", "lucius-bg");
  // Volta para o fundo do logo antes do login
  document.body.classList.add("login-bg");
  location.reload();
}

function showDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (!user) return;

  // Esconde login, mostra dashboard
  document.getElementById("login-section").classList.add("hidden");
  document.getElementById("dashboard-section").classList.remove("hidden");

  document.getElementById("user-info").innerText = user.username;
  document.getElementById("role-info").innerText = user.role;

  const userImg = document.getElementById("user-img");
  let imgSrc = "";

  // Remove a classe de fundo inicial
  document.body.classList.remove("login-bg");

  if (user.username === "batman") {
    imgSrc = "img/batman.png";
    document.body.classList.add("batman-bg");
  } else if (user.username === "alfred") {
    imgSrc = "img/alfred.png";
    document.body.classList.add("alfred-bg");
  } else if (user.username === "lucius") {
    imgSrc = "img/robo.png";
    document.body.classList.add("lucius-bg");
  }

  if (imgSrc) {
    userImg.src = imgSrc;
    userImg.style.display = "block";
  } else {
    userImg.style.display = "none";
  }

  document.body.classList.add("logged-in");

  if (user.role === "admin" || user.role === "manager" || user.role === "gestor") {
    document.getElementById("resource-section").classList.remove("hidden");
    renderResources();
  }

  updateResourceCount();
}

function addResource() {
  const name = document.getElementById("resource-name").value;
  const type = document.getElementById("resource-type").value;
  if (!name) return;
  const resources = JSON.parse(localStorage.getItem("resources") || "[]");
  resources.push({ name, type });
  localStorage.setItem("resources", JSON.stringify(resources));
  document.getElementById("resource-name").value = "";
  renderResources();
  updateResourceCount();
}

function deleteResource(index) {
  const resources = JSON.parse(localStorage.getItem("resources") || "[]");
  resources.splice(index, 1);
  localStorage.setItem("resources", JSON.stringify(resources));
  renderResources();
  updateResourceCount();
}

function renderResources() {
  const resources = JSON.parse(localStorage.getItem("resources") || "[]");
  const tbody = document.querySelector("#resource-table tbody");
  tbody.innerHTML = "";

  resources.forEach((res, i) => {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    nameCell.innerText = res.name;

    const typeCell = document.createElement("td");
    typeCell.innerText = res.type;

    const actionCell = document.createElement("td");
    const button = document.createElement("button");
    button.innerHTML = `<i class="fas fa-trash-alt"></i> Remover`;
    button.onclick = () => deleteResource(i);
    actionCell.appendChild(button);

    row.appendChild(nameCell);
    row.appendChild(typeCell);
    row.appendChild(actionCell);
    tbody.appendChild(row);
  });
}

function updateResourceCount() {
  const resources = JSON.parse(localStorage.getItem("resources") || "[]");
  document.getElementById("resource-count").innerText = resources.length;
}

window.onload = () => {
  const user = localStorage.getItem("user");
  if (user) {
    showDashboard();
  } else {
    // Garante que o fundo do logo apareça ao carregar a página se não estiver logado
    document.body.classList.add("login-bg");
  }
};
