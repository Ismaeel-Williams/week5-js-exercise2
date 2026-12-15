document.querySelector("#updateNameBtn").addEventListener("click", function() {
    const newName = prompt("Enter new name:");
    document.querySelector("#profileName").textContent = newName;
});

document.querySelector("#updateRoleBtn").addEventListener("click", function() {
    const newRole = prompt("Enter new role:");
    document.querySelector("#profileRole").textContent = newRole;
});

document.querySelector("#toggleStatusBtn").addEventListener("click", function() {
    const profileCard = document.querySelector("#profileCard");
    profileCard.classList.toggle("active-status");
});

document.querySelector("#changeImageBtn").addEventListener("click", function() {
    const newImage = prompt("Enter new image URL:");
    document.querySelector("#profileImage").src = newImage;
});