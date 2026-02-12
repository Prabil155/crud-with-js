import { createItems } from "./items.js";
import { createForm } from "./form.js";

/* =======================
   Local Storage Functions
   ======================= */
function getLocalStorage() {
  const list = localStorage.getItem("grocery-list");
  if (list) {
    return JSON.parse(list);
  }
  return [];
}

function setLocalStorage(itemsArray) {
  localStorage.setItem("grocery-list", JSON.stringify(itemsArray));
}

/* =======================
   State
   ======================= */
let items = getLocalStorage();
let editId = null;

/* =======================
   Render App
   ======================= */
function render() {
  const app = document.getElementById("app");
  app.innerHTML = "";

  const formElement = createForm(
    editId,
    editId ? items.find((item) => item.id === editId) : null
  );
  const itemsElement = createItems(items);

  app.appendChild(formElement);
  app.appendChild(itemsElement);
}

/* =======================
   Helpers
   ======================= */
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

/* =======================
   Add Item
   ======================= */
export function addItem(itemName) {
  const newItem = {
    id: generateId(),
    name: itemName,
    completed: false,
  };

  items = [...items, newItem];
  setLocalStorage(items);
  render();
  setTimeout(() => alert("Item Added Successfully!"), 0);
}

/* =======================
   Toggle Completed
   ======================= */
export function editCompleted(itemId) {
  items = items.map((item) => {
    if (item.id === itemId) {
      return { ...item, completed: !item.completed };
    }
    return item;
  });

  setLocalStorage(items);
  render();
}

/* =======================
   Remove Item
   ======================= */
export function removeItem(itemId) {
  items = items.filter((item) => item.id !== itemId);
  setLocalStorage(items);
  render();
  setTimeout(() => alert("Item Deleted Successfully!"), 0);
}

/* =======================
   Update Item Name
   ======================= */
export function updateItemName(newName) {
  items = items.map((item) => {
    if (item.id === editId) {
      return { ...item, name: newName };
    }
    return item;
  });

  editId = null;
  setLocalStorage(items);
  render();
  setTimeout(() => alert("Item Updated Successfully!"), 0);
}

/* =======================
   Set Edit ID
   ======================= */
export function setEditId(itemId) {
  editId = itemId;
  render();

  // Focus input after render
  setTimeout(() => {
    const input = document.querySelector(".form-input");
    if (input) input.focus();
  }, 0);
}

/* =======================
   Initialize App
   ======================= */
render();
