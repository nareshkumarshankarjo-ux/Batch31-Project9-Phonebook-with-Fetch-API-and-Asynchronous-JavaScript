// JSON Server URL
const url = "http://localhost:3000/contacts";

// =========================
// Display All Contacts
// =========================
async function DisplayDetails(contactList = null) {

    try {

        let data;

        if (contactList === null) {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error("Failed to fetch contacts");
            }

            data = await response.json();
        } else {
            data = contactList;
        }

        let row = "";

        if (data.length === 0) {

            row = `
            <tr>
                <td colspan="4">No Contacts Found</td>
            </tr>
            `;

        } else {

            data.forEach(contact => {

                row += `
                <tr>

                    <td>${contact.name}</td>

                    <td>${contact.phone}</td>

                    <td>${contact.email}</td>

                    <td>

                        <button
                        class="edit"
                        onclick="EditData('${contact.id}',
                        '${contact.name}',
                        '${contact.phone}',
                        '${contact.email}')">

                        Edit

                        </button>

                        <button
                        class="delete"
                        onclick="DeleteData('${contact.id}')">

                        Delete

                        </button>

                    </td>

                </tr>
                `;

            });

        }

        document.getElementById("result").innerHTML = row;

    }

    catch (error) {

        alert("Unable to fetch contacts.");

        console.log(error);

    }

}

DisplayDetails();


// =========================
// Save / Update Contact
// =========================

async function SaveData() {

    const id = document.getElementById("contactid").value.trim();

    const name = document.getElementById("name").value.trim();

    const phone = document.getElementById("phone").value.trim();

    const email = document.getElementById("email").value.trim();


    // Validation

    if (name === "") {

        alert("Please enter Contact Name");

        return;

    }

    if (phone === "") {

        alert("Please enter Phone Number");

        return;

    }

    if (!/^[0-9]{10}$/.test(phone)) {

        alert("Phone Number must contain exactly 10 digits.");

        return;

    }

    if (email === "") {

        alert("Please enter Email Address");

        return;

    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Enter a valid Email Address");

        return;

    }

    const contact = {

        name,

        phone,

        email

    };


    try {

        if (id === "") {

            // POST

            await fetch(url, {

                method: "POST",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(contact)

            });

            alert("Contact Added Successfully");

        }

        else {

            // PUT

            await fetch(url + "/" + id, {

                method: "PUT",

                headers: {

                    "Content-Type": "application/json"

                },

                body: JSON.stringify(contact)

            });

            alert("Contact Updated Successfully");

        }

        ClearData();

        DisplayDetails();

    }

    catch (error) {

        alert("Unable to Save Contact");

        console.log(error);

    }

}



// =========================
// Edit Contact
// =========================

function EditData(id, name, phone, email) {

    document.getElementById("contactid").value = id;

    document.getElementById("name").value = name;

    document.getElementById("phone").value = phone;

    document.getElementById("email").value = email;

}



// =========================
// Delete Contact
// =========================

async function DeleteData(id) {

    const result = confirm("Are you sure you want to delete this contact?");

    if (!result) return;

    try {

        await fetch(url + "/" + id, {

            method: "DELETE"

        });

        alert("Contact Deleted Successfully");

        DisplayDetails();

    }

    catch (error) {

        alert("Unable to Delete Contact");

        console.log(error);

    }

}



// =========================
// Search Contact
// =========================

async function SearchData() {

    try {

        const keyword = document
            .getElementById("search")
            .value
            .toLowerCase();

        const response = await fetch(url);

        const data = await response.json();

        const filtered = data.filter(contact =>

            contact.name.toLowerCase().includes(keyword)

            ||

            contact.phone.includes(keyword)

        );

        DisplayDetails(filtered);

    }

    catch (error) {

        alert("Search Failed");

        console.log(error);

    }

}



// =========================
// Clear Form
// =========================

function ClearData() {

    document.getElementById("contactid").value = "";

    document.getElementById("name").value = "";

    document.getElementById("phone").value = "";

    document.getElementById("email").value = "";

}