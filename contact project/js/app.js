let contacts = [
  { name: "Mona Abdo", phone: "0123456789", email: "mona@example.com", gender: "female" },
  { name: "Karim Ali", phone: "0112233445", email: "karim@example.com", gender: "male" },
  { name: "Mohamed Ali", phone: "0101112233", email: "mohamed@example.com", gender: "male" },
  { name: "Eman Ali", phone: "0129876543", email: "eman@example.com", gender: "female" }
];

let selectedIndex = null;

function renderContacts() {
  let list = $("#contactList");
  list.empty();

  contacts.forEach((c, i) => {
    let img = c.gender === "female"
      ? "images/avatar-female.png"
      : "images/avatar-male.png";

    list.append(`
      <li>
        <div class="contact-row">
          <a href="#pageDetail" class="contact-link" data-index="${i}">
            <div class="contact-info">
              <img src="${img}" class="contact-img">
              <span>${c.name}</span>
            </div>
          </a>
          <a href="tel:${c.phone}" class="call-btn ui-btn ui-btn-inline ui-mini ui-icon-phone ui-btn-icon-notext"></a>
        </div>
      </li>
    `);
  });

  list.listview("refresh");
}

$(document).on("click", ".contact-link", function () {
  selectedIndex = $(this).data("index");
  let c = contacts[selectedIndex];

  $("#contactName").text(c.name);
  $("#contactPhone").html("📞 " + c.phone);
  $("#contactEmail").html("✉️ " + c.email);
  $("#contactPhoto").attr("src", c.gender === "female"
    ? "images/avatar-female.png"
    : "images/avatar-male.png"
  );
  $("#callContact").attr("href", "tel:" + c.phone);
});

$("#addContactForm").submit(function (e) {
  e.preventDefault();

  let newContact = {
    name: $("#name").val(),
    phone: $("#phone").val(),
    email: $("#email").val(),
    gender: $("input[name='gender']:checked").val()
  };

  contacts.push(newContact);
  renderContacts();
  this.reset();
  $.mobile.changePage("#pageList");
});

$(document).on("pagebeforeshow", "#pageEdit", function () {
  if (selectedIndex === null) return;
  let c = contacts[selectedIndex];
  $("#editName").val(c.name);
  $("#editPhone").val(c.phone);
  $("#editEmail").val(c.email);
  $(`input[name='editGender'][value='${c.gender}']`).prop("checked", true).checkboxradio("refresh");
});

$("#editContactForm").submit(function (e) {
  e.preventDefault();
  if (selectedIndex === null) return;

  contacts[selectedIndex] = {
    name: $("#editName").val(),
    phone: $("#editPhone").val(),
    email: $("#editEmail").val(),
    gender: $("input[name='editGender']:checked").val()
  };

  renderContacts();
  $.mobile.changePage("#pageDetail");
  let c = contacts[selectedIndex];
  $("#contactName").text(c.name);
  $("#contactPhone").text("📞 " + c.phone);
  $("#contactEmail").text("✉️ " + c.email);
  $("#contactPhoto").attr("src", c.gender === "female"
    ? "images/avatar-female.png"
    : "images/avatar-male.png"
  );
  $("#callContact").attr("href", "tel:" + c.phone);
});

$("#confirmDelete").on("click", function () {
  if (selectedIndex !== null) {
    contacts.splice(selectedIndex, 1);
    selectedIndex = null;
    renderContacts();
    $.mobile.changePage("#pageList");
  }
});

$(document).on("pageinit", "#pageList", renderContacts);
