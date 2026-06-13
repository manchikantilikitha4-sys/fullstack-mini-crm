const API = "http://127.0.0.1:5000/leads";

async function getLeads() {

  const response = await fetch(API);
  const leads = await response.json();

  let output = "";

  leads.forEach(lead => {
   output += `
<div class="card">
    <h3>${lead.name}</h3>
    <p>Email: ${lead.email}</p>
    <p>Source: ${lead.source}</p>
    <p>Status: ${lead.status}</p>
</div>
`;
  });

  document.getElementById("leadList").innerHTML = output;
}

async function addLead() {

  const name =
  document.getElementById("name").value;

  const email =
  document.getElementById("email").value;

  const source =
  document.getElementById("source").value;

  await fetch(API,{
    method:"POST",
    headers:{
      "Content-Type":"application/json"
    },
    body:JSON.stringify({
      name,
      email,
      source,
      status:"New"
    })
  });

  getLeads();
}

getLeads();