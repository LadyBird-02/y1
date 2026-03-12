const API = "http://localhost:5000";

/* ---------------- STUDENT REGISTER ---------------- */

const registerForm = document.getElementById("registerForm");

if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      name: document.getElementById("name").value,
      roll_no: document.getElementById("roll").value,
      department: document.getElementById("dept").value,
      cgpa: document.getElementById("cgpa").value,
      skills: document.getElementById("skills").value,
      password: document.getElementById("password").value
    };

    const res = await fetch(API + "/student/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.message);

    
    window.location.href = "studentLogin.html";
  });
}

/* ---------------- STUDENT LOGIN ---------------- */

const loginForm = document.getElementById("loginForm");

if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      roll_no: document.getElementById("roll_no").value,
      password: document.getElementById("password").value
    };

    const res = await fetch(API + "/student/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.message);

    if (result.message === "Login Success") {
      localStorage.setItem("studentName", data.roll_no);
      window.location.href = "companies.html";
    }
  });
}

/* ---------------- ADMIN LOGIN ---------------- */

const adminLoginForm = document.getElementById("adminLoginForm");

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      username: document.getElementById("username").value,
      password: document.getElementById("adminPassword").value
    };

    const res = await fetch(API + "/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.message);

    if (result.message === "Admin Login Success") {
      window.location.href = "adminDashboard.html";
    }
  });
}

/* ---------------- ADD COMPANY (ADMIN) ---------------- */

const companyForm = document.getElementById("companyForm");

if (companyForm) {
  companyForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
      company_name: document.getElementById("company_name").value,
      role: document.getElementById("role").value,
      min_cgpa: document.getElementById("min_cgpa").value,
      package: document.getElementById("package").value
    };

    const res = await fetch(API + "/addCompany", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    alert(result.message);
  });
}

/* ---------------- LOAD COMPANIES ---------------- */

async function loadCompanies() {
  const res = await fetch(API + "/companies");

  const companies = await res.json();

  let html = "";

  companies.forEach((c) => {
    html += `
      <div>
        <h3>${c.company_name}</h3>
        <p>Role: ${c.role}</p>
        <p>Minimum CGPA: ${c.min_cgpa}</p>
        <p>Package: ${c.package}</p>
        <button onclick="applyJob('${c.company_name}','${c.role}')">Apply</button>
      </div>
    `;
  });

  document.getElementById("companies").innerHTML = html;
}

/* ---------------- APPLY JOB ---------------- */

async function applyJob(company, role) {
  const studentName = localStorage.getItem("studentName");

  const res = await fetch(API + "/apply", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      student_name: studentName,
      company: company,
      role: role
    })
  });

  const result = await res.json();

  alert(result.message);
}

/* ---------------- LOAD APPLICATIONS (ADMIN) ---------------- */

async function loadApplications() {
  const res = await fetch(API + "/applications");

  const apps = await res.json();

  let html = "";

  apps.forEach((a) => {
    html += `
      <div>
        <p><b>Student:</b> ${a.student_name}</p>
        <p><b>Company:</b> ${a.company}</p>
        <p><b>Role:</b> ${a.role}</p>
        <p><b>Status:</b> ${a.status}</p>
        <hr>
      </div>
    `;
  });

  document.getElementById("applications").innerHTML = html;
}