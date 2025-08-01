

// let contacts = [];

// window.onload = function () {
//     loadContact();
// };

// function addBtns() {
//     let con = document.getElementById("name");
//     let cont = document.getElementById("number");

//     let conText = con.value.trim();
//     let contText = cont.value.trim();

//     if (conText === "" || contText === "") {
//         alert("Enter both name and number.");
//         return;
//     }

//     contacts.push({ name: conText, phone: contText });

//     con.value = "";
//     cont.value = "";

//     saveContact();
//     renderContact();
// }

// function renderContact() {
//     const ultag = document.getElementById("ultags");
//     ultag.innerHTML = "";

//     contacts.forEach((contact, index) => {
//         const li = document.createElement('li');
//         li.textContent = `${contact.name} - ${contact.phone} `;

//         let editBtn = document.createElement("button");
//         editBtn.textContent = "Edit";
//         editBtn.onclick = () => {
//             let newName = prompt("Enter new name", contact.name);
//             let newPhone = prompt("Enter new phone", contact.phone);

//             if (newName && newPhone) {
//                 updateContact(index, newName.trim(), newPhone.trim());
//             }
//         };

//         let delBtn = document.createElement("button");
//         delBtn.textContent = "Delete";
//         delBtn.onclick = function () {
//             deleteContact(index);
//         };

//         li.appendChild(editBtn);
//         li.appendChild(delBtn);
//         ultag.appendChild(li);
//     });
// }

// function deleteContact(index) {
//     contacts.splice(index, 1);
//     saveContact();
//     renderContact();
// }

// function updateContact(index, newName, newPhone) {
//     contacts[index].name = newName;
//     contacts[index].phone = newPhone;
//     saveContact();
//     renderContact();
// }

// function saveContact() {
//     localStorage.setItem('contacts', JSON.stringify(contacts)); // ✅ Fixed key
// }

// function loadContact() {
//     const stored = localStorage.getItem("contacts"); // ✅ Matching key
//     if (stored) {
//         contacts = JSON.parse(stored);
//         renderContact();
//     }
// }

let contacts = [];

window.onload = function () {
  loadContact();
};

function addBtns() {
  let con = document.getElementById("name");
  let cont = document.getElementById("number");

  let conText = con.value.trim();
  let contText = cont.value.trim();

  if (conText === "" || contText === "") {
    alert("Enter both name and number.");
    return;
  }

  contacts.push({ name: conText, phone: contText });

  con.value = "";
  cont.value = "";

  saveContact();
  renderContact();
}

function renderContact() {
  const ultag = document.getElementById("ultags");
  ultag.innerHTML = "";

  contacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.textContent = `${contact.name} - ${contact.phone} `;

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      let newName = prompt("Enter new name", contact.name);
      let newPhone = prompt("Enter new phone", contact.phone);

      if (newName && newPhone) {
        updateContact(index, newName.trim(), newPhone.trim());
        filterContacts(); // maintain search if active
      }
    };

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
      deleteContact(index);
      filterContacts(); // maintain search if active
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);
    ultag.appendChild(li);
  });
}

function deleteContact(index) {
  contacts.splice(index, 1);
  saveContact();
  renderContact();
}

function updateContact(index, newName, newPhone) {
  contacts[index].name = newName;
  contacts[index].phone = newPhone;
  saveContact();
  renderContact();
}

function saveContact() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function loadContact() {
  const stored = localStorage.getItem("contacts");
  if (stored) {
    contacts = JSON.parse(stored);
    renderContact();
  }
}

function filterContacts() {
  const searchInput = document.getElementById("search").value.trim().toLowerCase();
  const filtered = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchInput)
  );

  renderFilteredContacts(filtered);
}

function renderFilteredContacts(filteredContacts) {
  const ultag = document.getElementById("ultags");
  ultag.innerHTML = "";

  filteredContacts.forEach((contact, index) => {
    const li = document.createElement("li");
    li.textContent = `${contact.name} - ${contact.phone} `;

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => {
      let newName = prompt("Enter new name", contact.name);
      let newPhone = prompt("Enter new phone", contact.phone);

      if (newName && newPhone) {
        updateContact(index, newName.trim(), newPhone.trim());
        filterContacts();
      }
    };

    let delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = function () {
      deleteContact(index);
      filterContacts();
    };

    li.appendChild(editBtn);
    li.appendChild(delBtn);
    ultag.appendChild(li);
  });
}
