let studentArray = [];
const regform = document.getElementById("regform");
const studentName = document.getElementById("name");
const nameError = document.getElementById("nameError");
const studentEmail = document.getElementById("email");
const emailError = document.getElementById("emailError");
const method = document.getElementById("method");
const methodError = document.getElementById("methodError");
const password = document.getElementById("password");
const conPassword = document.getElementById("conPassword");
const passwordError = document.getElementById("passwordError");
const submitStatus = document.getElementById("submitStatus");

function takeData(event) {
  event.preventDefault();
  const data = new FormData(event.target);
  // Password isn't in the object, so the object doesn't depend on the password check. That's why the check can go above or below the object without breaking anything.
  if (password.value !== conPassword.value) {
    //bad case approach
    conPassword.focus();
    passwordError.textContent = "mismatch password";
    return;
  } else {
    passwordError.textContent = "";
  }

  const student = {
    name: data.get("studentName"),
    email: data.get("studentEmail").toLocaleLowerCase().trim(),
    address: data.get("studentAddress"),
    gender: data.get("studentGender"),
    degree: data.get("studentDegree"),
    city: data.get("city"),
    method: data.getAll("method"),
    about: data.get("about"),
  };

  function check(saved) {
    return studentEmail.value.toLowerCase().trim() === saved.email;
  }
  const emailChecked = studentArray.some(check);
  if (emailChecked) {
    emailError.textContent = "Email already Exists";
    return; //stops the array to enter duplicate array
  } else {
    emailError.textContent = "";
  }
  if (student.method.length === 0) {
    methodError.textContent = "Atleast select one option";
    return;
  } else {
    methodError.textContent = "";
  }
  studentArray.push(student);
  sendData(student);
  console.log(studentArray);
  regform.reset();
}
function checkNameError() {
  if (studentName.value.trim().length < 3) {
    nameError.textContent = "At least three characters Please";
  } else {
    nameError.textContent = ""; //used to remove the message above
  }
}
async function sendData(info) {
  try {
    submitStatus.textContent = "sending"; //a message placed after it would only appear once the waiting is over.
    const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(info),
    });
    const show = await response.json();
    console.log(show);
    if (!response.ok) {
      throw new Error("Server rejected it");
    }
    submitStatus.textContent = "Registered successfully.";
  } catch (error) {
    submitStatus.textContent = "Could not submit";
  }
}
regform.addEventListener("submit", takeData);
studentName.addEventListener("input", checkNameError);
