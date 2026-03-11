// Create a "close" button and append it to each list item
const myNodelist = document.getElementsByTagName("LI");

for (let i = 0; i < myNodelist.length; i++) {
  const span = document.createElement("SPAN");
  const txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  myNodelist[i].appendChild(span);
}

// Click on a close button to hide the current list item
const closeButtons: HTMLCollectionOf<Element> =
  document.getElementsByClassName("close");

for (let i = 0; i < closeButtons.length; i++) {
  const btn = closeButtons[i] as HTMLElement;
  btn.onclick = function () {
    const div = btn.parentElement;
    if (div) {
      (div as HTMLElement).style.display = "none";
    }
  };
}

// Add button click handler
const addBtn = document.getElementById("addBtn");
if (addBtn) {
  addBtn.addEventListener("click", newElement);
}

// Add a "checked" symbol when clicking on a list item
const list = document.querySelector("ul");
if (list) {
  list.addEventListener(
    "click",
    function (ev: MouseEvent) {
      const target = ev.target as HTMLElement;
      if (target.tagName === "LI") {
        target.classList.toggle("checked");
      }
    },
    false
  );
}

// Create a new list item when clicking on the "Add" button
function newElement(): void {
  const li = document.createElement("li");
  const inputEl = document.getElementById("myInput");
  const listEl = document.getElementById("myUL");

  if (!inputEl || !(inputEl instanceof HTMLInputElement)) {
    return;
  }

  const inputValue = inputEl.value;
  const t = document.createTextNode(inputValue);
  li.appendChild(t);

  if (inputValue === "") {
    alert("You must write something!");
  } else if (listEl) {
    listEl.appendChild(li);
  }

  inputEl.value = "";

  const span = document.createElement("SPAN");
  const txt = document.createTextNode("\u00D7");
  span.className = "close";
  span.appendChild(txt);
  li.appendChild(span);

  (span as HTMLElement).onclick = function () {
    const div = span.parentElement;
    if (div) {
      (div as HTMLElement).style.display = "none";
    }
  };
}
