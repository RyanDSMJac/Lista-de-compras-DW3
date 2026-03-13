const API = "/shoppingitems";

const form = document.getElementById("form");
const list = document.getElementById("list");

async function loadItems() {

  const res = await fetch(API);
  const items = await res.json();

  list.innerHTML = "";

  items.forEach(item => {

    const li = document.createElement("li");

    li.innerHTML = `
      ${item.name} - R$${item.price.toFixed(2)}
      <button onclick="editItem('${item._id}', '${item.name}', ${item.price})">Editar</button>
      <button onclick="deleteItem('${item._id}')">Excluir</button>
    `;

    list.appendChild(li);
  });
}

form.addEventListener("submit", async (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const price = parseFloat(document.getElementById("price").value);

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, price })
  });

  form.reset();
  loadItems();
});

async function deleteItem(id) {

  await fetch(`${API}/${id}`, {
    method: "DELETE"
  });

  loadItems();
}

async function editItem(id, oldName, oldPrice) {

  const name = prompt("Novo nome:", oldName);
  const price = prompt("Novo preço:", oldPrice);

  if (!name || !price) return;

  await fetch(`${API}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name,
      price: parseFloat(price)
    })
  });

  loadItems();
}

loadItems();