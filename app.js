window.onload = function() {
  const login = document.getElementById("login");
  const menu = document.getElementById("menu");
  const roleTitle = document.getElementById("roleTitle");
  const user = document.getElementById("user");
  const pass = document.getElementById("pass");

  const users = {
    "Maxiobed97": { password: "Abobmipi97", role: "Administrateur" },
    "agent1": { password: "1234", role: "Agent" },
    "edit1": { password: "1234", role: "Éditeur" },
    "invest1": { password: "1234", role: "Investisseur" }
  };

  let currentUser = null;

  // LOGIN
  window.login = function() {
    const u = user.value;
    const p = pass.value;
    if (!users[u] || users[u].password !== p) { alert("Identifiants incorrects"); return; }
    currentUser = u;
    loginDiv(false);
    menuDiv(true);
    roleTitle.innerText = "Rôle : " + users[u].role;
    loadClients();
  }

  window.logout = function() { location.reload(); }
  window.show = function(id) {
    document.querySelectorAll("div").forEach(d => d.classList.add("hidden"));
    menu.classList.remove("hidden");
    document.getElementById(id).classList.remove("hidden");
    if (id === "client") loadClients();
  }

  function loginDiv(show) { login.classList.toggle("hidden", !show); }
  function menuDiv(show) { menu.classList.toggle("hidden", !show); }

  function getClients() { return JSON.parse(localStorage.getItem("clients")) || []; }

  window.saveClient = function() {
    const nom = document.getElementById("nom").value;
    const sexe = document.getElementById("sexe").value;
    const idnum = document.getElementById("idnum").value;
    const tel = document.getElementById("tel").value;
    const adresse = document.getElementById("adresse").value;
    const representant = document.getElementById("representant").value;
    const montant = document.getElementById("montant").value;
    const dateoctroi = document.getElementById("dateoctroi").value;
    const duree = document.getElementById("duree").value;
    const mensualite = document.getElementById("mensualite").value;
    const taux = document.getElementById("taux").value;

    if (!nom || !sexe || !idnum || !tel || !adresse || !representant || !montant || !dateoctroi || !duree || !mensualite || !taux) {
      alert("Tous les champs sont obligatoires"); return;
    }

    const clients = getClients();
    clients.push({ nom,sexe,idnum,tel,adresse,representant,montant,dateoctroi,duree,mensualite,taux,agent: currentUser });
    localStorage.setItem("clients", JSON.stringify(clients));

    ["nom","sexe","idnum","tel","adresse","representant","montant","dateoctroi","duree","mensualite","taux"].forEach(id=>document.getElementById(id).value="");
    loadClients();
  }

  function loadClients() {
    const list = document.getElementById("clientList");
    if (!list) return;
    list.innerHTML = "";
    const clients = getClients();
    clients.forEach((c,i)=>{
      if (users[currentUser].role === "Agent" && c.agent !== currentUser) return;
      const li = document.createElement("li");
      li.innerText = `${c.nom} | ${c.sexe} | ${c.idnum} | ${c.tel} | ${c.adresse} | Rep: ${c.representant} | Montant: ${c.montant} | Date: ${c.dateoctroi} | Durée: ${c.duree} | Mensualité: ${c.mensualite} | Taux: ${c.taux} | Agent: ${c.agent}`;
      list.appendChild(li);
    });
  }

  // Export PDF
  window.exportPDF = function() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const clients = getClients();
    if (clients.length===0){ alert("Aucun client à exporter !"); return; }
    let y=10;
    doc.setFontSize(12); doc.text("Liste des clients ES Micro Credit",10,y); y+=10;
    clients.forEach((c,i)=>{
      if(users[currentUser].role==="Agent" && c.agent!==currentUser) return;
      const line=`${i+1}. ${c.nom} | ${c.sexe} | ${c.idnum} | ${c.tel} | ${c.montant} | Agent:${c.agent}`;
      doc.text(line,10,y); y+=7; if(y>280){doc.addPage();y=10;}
    });
    doc.save("clients.pdf");
  }

  // Export Excel
  window.exportExcel = function() {
    const clients=getClients().filter(c=>!(users[currentUser].role==="Agent" && c.agent!==currentUser));
    if(clients.length===0){alert("Aucun client à exporter !");return;}
    const data=clients.map(c=>({
      Nom:c.nom,Sexe:c.sexe,ID:c.idnum,Téléphone:c.tel,Adresse:c.adresse,Représentant:c.representant,
      Montant:c.montant,DateOctroi:c.dateoctroi,Durée:c.duree,Mensualité:c.mensualite,Taux:c.taux,Agent:c.agent
    }));
    const ws=XLSX.utils.json_to_sheet(data);
    const wb=XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb,ws,"Clients");
    XLSX.writeFile(wb,"clients.xlsx");
  }
}
