const userRecords = [
  { id: 1, name: "Olivia Rhye", email: "olivia@northstar.io", role: "Admin", department: "Operations", status: "Active", lastLogin: "Just now", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 2, name: "Phoenix Baker", email: "phoenix@northstar.io", role: "Editor", department: "Design", status: "Active", lastLogin: "12 min ago", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 3, name: "Lana Steiner", email: "lana@northstar.io", role: "Member", department: "Engineering", status: "Active", lastLogin: "1 hr ago", avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 4, name: "Demi Wilkinson", email: "demi@northstar.io", role: "Editor", department: "Marketing", status: "Invited", lastLogin: "—", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 5, name: "Candice Wu", email: "candice@northstar.io", role: "Member", department: "Engineering", status: "Active", lastLogin: "Yesterday", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 6, name: "Natali Craig", email: "natali@northstar.io", role: "Viewer", department: "Finance", status: "Inactive", lastLogin: "5 days ago", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 7, name: "Drew Cano", email: "drew@northstar.io", role: "Member", department: "Product", status: "Active", lastLogin: "Yesterday", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 8, name: "Orlando Diggs", email: "orlando@northstar.io", role: "Admin", department: "Operations", status: "Active", lastLogin: "2 days ago", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80", added: false },
  { id: 9, name: "Marcus Chen", email: "marcus@northstar.io", role: "Member", department: "Engineering", status: "Active", lastLogin: "8 min ago", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 10, name: "Priya Sharma", email: "priya@northstar.io", role: "Editor", department: "Design", status: "Active", lastLogin: "22 min ago", avatar: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 11, name: "Ethan Brooks", email: "ethan@northstar.io", role: "Viewer", department: "Finance", status: "Invited", lastLogin: "—", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 12, name: "Sofia Martinez", email: "sofia@northstar.io", role: "Member", department: "Marketing", status: "Active", lastLogin: "35 min ago", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 13, name: "Ava Patel", email: "ava@northstar.io", role: "Editor", department: "Product", status: "Active", lastLogin: "1 hr ago", avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 14, name: "Noah Kim", email: "noah@northstar.io", role: "Member", department: "Engineering", status: "Active", lastLogin: "2 hrs ago", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 15, name: "Isabella Ross", email: "isabella@northstar.io", role: "Viewer", department: "Operations", status: "Active", lastLogin: "3 hrs ago", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=96&q=80", added: true },
  { id: 16, name: "Liam Cooper", email: "liam@northstar.io", role: "Member", department: "Design", status: "Active", lastLogin: "4 hrs ago", avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=96&q=80", added: true }
];

const state = { query: "", status: "", role: "", tab: "all", page: 1, pageSize: 8, sort: "name", direction: 1, editingId: null, modalMode: "view", chartPeriod: "30d" };
const usersBody = document.getElementById("usersTableBody");
const modalElement = document.getElementById("userModal");
const userModal = new bootstrap.Modal(modalElement);
const toastContainer = document.getElementById("toastContainer");
let toastSequence = 0;

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
}

function showToast(message) {
  const toast = document.createElement("div");
  toast.className = "toast show";
  toast.setAttribute("role", "status");
  toast.innerHTML = `<div class="toast-body"><i class="bi bi-check-circle-fill toast-check" aria-hidden="true"></i><span></span><button type="button" class="btn-close" aria-label="Close"></button></div>`;
  toast.querySelector(".toast-body span").textContent = message;
  toast.querySelector(".btn-close").addEventListener("click", () => toast.remove());
  toastContainer.append(toast);
  window.setTimeout(() => toast.remove(), 3500 + (toastSequence++ % 4) * 120);
}

function getVisibleUsers() {
  const query = state.query.trim().toLowerCase();
  return userRecords
    .filter(user => state.tab !== "new" || user.added)
    .filter(user => !state.status || user.status === state.status)
    .filter(user => !state.role || user.role === state.role)
    .filter(user => !query || [user.name, user.email, user.role, user.department, user.status].some(value => value.toLowerCase().includes(query)))
    .sort((a, b) => String(a[state.sort]).localeCompare(String(b[state.sort])) * state.direction);
}

function renderUsers() {
  usersBody.setAttribute("aria-busy", "false");
  const users = getVisibleUsers();
  const pageCount = Math.max(1, Math.ceil(users.length / state.pageSize));
  state.page = Math.min(state.page, pageCount);
  const start = (state.page - 1) * state.pageSize;
  const pageUsers = users.slice(start, start + state.pageSize);
  document.getElementById("totalUsersBadge").textContent = users.length;
  document.getElementById("paginationInfo").textContent = users.length
    ? `Showing ${start + 1}–${Math.min(start + state.pageSize, users.length)} of ${users.length} users`
    : "Showing 0 users";
  document.getElementById("pageIndicator").textContent = `${state.page} / ${pageCount}`;
  document.getElementById("previousPage").disabled = state.page <= 1;
  document.getElementById("nextPage").disabled = state.page >= pageCount;
  if (!pageUsers.length) {
    usersBody.innerHTML = `<tr><td class="empty-state" colspan="6"><i class="bi bi-people"></i><strong>No users found</strong><span>Try adjusting your search or filters.</span></td></tr>`;
    return;
  }
  usersBody.innerHTML = pageUsers.map(user => `
    <tr>
      <td><div class="user-cell"><img src="${user.avatar}" alt=""><span><strong>${escapeHTML(user.name)}</strong><small>${escapeHTML(user.email)}</small></span></div></td>
      <td><span class="role-badge">${escapeHTML(user.role)}</span></td>
      <td class="department-cell">${escapeHTML(user.department)}</td>
      <td><span class="account-status ${escapeHTML(user.status.toLowerCase())}">${escapeHTML(user.status)}</span></td>
      <td class="last-login">${escapeHTML(user.lastLogin)}</td>
      <td><div class="dropdown action-dropdown"><button class="row-action-button" type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Actions for ${escapeHTML(user.name)}"><i class="bi bi-three-dots"></i></button><ul class="dropdown-menu dropdown-menu-end action-menu"><li><button class="dropdown-item" type="button" data-action="view" data-id="${user.id}"><i class="bi bi-eye"></i>View details</button></li><li><button class="dropdown-item" type="button" data-action="edit" data-id="${user.id}"><i class="bi bi-pencil"></i>Edit user</button></li><li><button class="dropdown-item delete-action" type="button" data-action="delete" data-id="${user.id}"><i class="bi bi-trash3"></i>Delete user</button></li></ul></div></td>
    </tr>`).join("");
}

function syncSearch(query) {
  state.query = query;
  state.page = 1;
  renderUsers();
}

function openUserModal(user, mode) {
  state.editingId = user.id;
  state.modalMode = mode;
  const isEdit = mode === "edit";
  const isInvite = mode === "invite";
  document.getElementById("userModalEyebrow").textContent = isInvite ? "NEW TEAM MEMBER" : isEdit ? "EDIT USER" : "USER DETAILS";
  document.getElementById("userModalTitle").textContent = isInvite ? "Invite a user" : isEdit ? "Edit user" : "User details";
  document.getElementById("saveUserButton").textContent = isInvite ? "Send invitation" : "Save changes";
  document.getElementById("saveUserButton").classList.toggle("d-none", !isEdit && !isInvite);
  const body = document.getElementById("userModalBody");
  if (isInvite) {
    body.innerHTML = `
      <div class="modal-form-grid">
        <div class="modal-form-field"><label for="editName">Full name</label><input id="editName" placeholder="e.g. Alex Morgan" required></div>
        <div class="modal-form-field"><label for="editEmail">Email address</label><input id="editEmail" type="email" placeholder="alex@company.com" required></div>
        <div class="modal-form-field"><label for="editRole">Role</label><select id="editRole"><option>Member</option><option>Admin</option><option>Editor</option><option>Viewer</option></select></div>
        <div class="modal-form-field"><label for="editDepartment">Department</label><input id="editDepartment" placeholder="e.g. Product" required></div>
      </div>`;
  } else if (isEdit) {
    body.innerHTML = `
      <div class="modal-user-header"><img src="${user.avatar}" alt=""><span><strong>${escapeHTML(user.name)}</strong><small>${escapeHTML(user.email)}</small></span></div>
      <div class="modal-form-grid">
        <div class="modal-form-field"><label for="editName">Full name</label><input id="editName" value="${escapeHTML(user.name)}" required></div>
        <div class="modal-form-field"><label for="editEmail">Email address</label><input id="editEmail" type="email" value="${escapeHTML(user.email)}" required></div>
        <div class="modal-form-field"><label for="editRole">Role</label><select id="editRole"><option ${user.role === "Admin" ? "selected" : ""}>Admin</option><option ${user.role === "Editor" ? "selected" : ""}>Editor</option><option ${user.role === "Member" ? "selected" : ""}>Member</option><option ${user.role === "Viewer" ? "selected" : ""}>Viewer</option></select></div>
        <div class="modal-form-field"><label for="editDepartment">Department</label><input id="editDepartment" value="${escapeHTML(user.department)}" required></div>
        <div class="modal-form-field"><label for="editStatus">Account status</label><select id="editStatus"><option ${user.status === "Active" ? "selected" : ""}>Active</option><option ${user.status === "Invited" ? "selected" : ""}>Invited</option><option ${user.status === "Inactive" ? "selected" : ""}>Inactive</option></select></div>
      </div>`;
  } else {
    body.innerHTML = `
      <div class="modal-user-header"><img src="${user.avatar}" alt=""><span><strong>${escapeHTML(user.name)}</strong><small>${escapeHTML(user.email)}</small></span></div>
      <div class="modal-detail-list">
        <div><span>Role</span><strong>${escapeHTML(user.role)}</strong></div><div><span>Department</span><strong>${escapeHTML(user.department)}</strong></div>
        <div><span>Account status</span><strong>${escapeHTML(user.status)}</strong></div><div><span>Last login</span><strong>${escapeHTML(user.lastLogin)}</strong></div>
      </div>`;
  }
  userModal.show();
}

function setupCharts() {
  if (!window.Chart) {
    showToast("Charts could not load. Check your internet connection.");
    return;
  }
  const styles = getComputedStyle(document.body);
  const gridColor = styles.getPropertyValue("--border").trim();
  const labelColor = styles.getPropertyValue("--muted").trim();
  const primary = document.body.classList.contains("dark-mode") ? "#9184ff" : "#6554e8";
  const chartFont = { family: "Inter", size: 9 };
  const commonOptions = {
    responsive: true, maintainAspectRatio: false,
    plugins: { legend: { display: false }, tooltip: { backgroundColor: "#151a27", padding: 9, titleFont: { size: 10, family: "Inter" }, bodyFont: { size: 9, family: "Inter" }, displayColors: false, cornerRadius: 6 } }
  };
  if (window.dashboardCharts) window.dashboardCharts.forEach(chart => chart.destroy());
  const growthContext = document.getElementById("growthChart");
  const growthGradient = growthContext.getContext("2d").createLinearGradient(0, 0, 0, 190);
  growthGradient.addColorStop(0, document.body.classList.contains("dark-mode") ? "rgba(145,132,255,.25)" : "rgba(101,84,232,.16)");
  growthGradient.addColorStop(1, "rgba(101,84,232,0)");
  const now = new Date();
  const growthPointCount = state.chartPeriod === "7d" ? 7 : state.chartPeriod === "90d" || state.chartPeriod === "12m" ? 12 : 11;
  const growthLabels = Array.from({ length: growthPointCount }, (_, index) => {
    const date = new Date(now);
    if (state.chartPeriod === "7d") {
      date.setDate(now.getDate() - (growthPointCount - index - 1));
      return date.toLocaleDateString("en-US", { weekday: "short" });
    }
    if (state.chartPeriod === "12m") {
      date.setDate(1);
      date.setMonth(now.getMonth() - (growthPointCount - index - 1));
      return date.toLocaleDateString("en-US", { month: "short" });
    }
    const daysAgo = Math.round((growthPointCount - index - 1) * (state.chartPeriod === "90d" ? 90 : 30) / (growthPointCount - 1));
    date.setDate(now.getDate() - daysAgo);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  });
  const growthValues = state.chartPeriod === "7d"
    ? [1780, 1810, 1775, 1880, 1910, 1850, 1965]
    : state.chartPeriod === "90d"
      ? [1120, 1190, 1255, 1320, 1285, 1430, 1510, 1595, 1705, 1820, 2015, 2240]
      : state.chartPeriod === "12m"
        ? [460, 520, 610, 580, 760, 850, 990, 1080, 1250, 1430, 1810, 2420]
        : [1580, 1615, 1600, 1690, 1715, 1680, 1780, 1810, 1880, 1935, 2020];
  const growthChart = new Chart(growthContext, {
    type: "line",
    data: { labels: growthLabels, datasets: [{ data: growthValues, borderColor: primary, backgroundColor: growthGradient, fill: true, tension: .4, borderWidth: 2, pointRadius: 0, pointHoverRadius: 4, pointHoverBackgroundColor: primary, pointHoverBorderColor: "#fff", pointHoverBorderWidth: 2 }] },
    options: { ...commonOptions, interaction: { intersect: false, mode: "index" }, scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: labelColor, font: chartFont, maxTicksLimit: 6, maxRotation: 0 } }, y: { min: 1200, max: 2600, border: { display: false, dash: [3, 4] }, grid: { color: gridColor, drawTicks: false }, ticks: { color: labelColor, font: chartFont, stepSize: 350, padding: 8, callback: value => value >= 1000 ? `${(value / 1000).toFixed(value % 1000 ? 1 : 0)}k` : value } } } }
  });
  const activityChart = new Chart(document.getElementById("activityChart"), {
    type: "bar",
    data: { labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"], datasets: [{ data: [96, 142, 118, 176, 137, 82, 105], backgroundColor: ["#e8e5ff", "#d9d4ff", "#c5bdff", primary, "#c5bdff", "#e8e5ff", "#dedbff"], borderRadius: 4, borderSkipped: false, maxBarThickness: 19 }] },
    options: { ...commonOptions, scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: labelColor, font: chartFont } }, y: { display: false, border: { display: false }, grid: { display: false }, min: 0, max: 200 } } }
  });
  const registrationLabels = Array.from({ length: 12 }, (_, index) => {
    const date = new Date(now);
    date.setDate(1);
    date.setMonth(now.getMonth() - (11 - index));
    return date.toLocaleDateString("en-US", { month: "short" });
  });
  const registrationValues = [121, 164, 139, 202, 180, 246, 210, 275, 242, 306, 329, 386];
  const registrationColors = registrationValues.map((_, index) => index === registrationValues.length - 1 ? primary : "#e4e0ff");
  const registrationChart = new Chart(document.getElementById("registrationChart"), {
    type: "bar",
    data: { labels: registrationLabels, datasets: [{ data: registrationValues, backgroundColor: registrationColors, borderRadius: 3, borderSkipped: false, maxBarThickness: 15 }] },
    options: { ...commonOptions, scales: { x: { grid: { display: false }, border: { display: false }, ticks: { color: labelColor, font: { family: "Inter", size: 8 }, maxRotation: 0 } }, y: { display: false, border: { display: false }, grid: { display: false }, max: 440 } } }
  });
  const departmentChart = new Chart(document.getElementById("departmentChart"), {
    type: "doughnut",
    data: { labels: ["Engineering", "Design", "Marketing", "Operations"], datasets: [{ data: [42, 24, 18, 16], backgroundColor: ["#6554e8", "#73a1f2", "#62c5a0", "#f1aa6b"], borderColor: styles.getPropertyValue("--surface").trim(), borderWidth: 3, hoverOffset: 4, spacing: 2 }] },
    options: { responsive: true, maintainAspectRatio: false, cutout: "76%", plugins: { legend: { display: false }, tooltip: { backgroundColor: "#151a27", padding: 8, titleFont: { size: 9, family: "Inter" }, bodyFont: { size: 9, family: "Inter" }, cornerRadius: 6, callbacks: { label: item => ` ${item.label}: ${item.raw}%` } } } }
  });
  window.dashboardCharts = [growthChart, activityChart, registrationChart, departmentChart];
}

document.getElementById("heroDate").textContent = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" }).toUpperCase();
document.getElementById("sidebarToggle").addEventListener("click", () => {
  if (window.matchMedia("(max-width: 850px)").matches) {
    document.body.classList.toggle("mobile-sidebar-open");
  } else {
    document.body.classList.toggle("sidebar-collapsed");
  }
});
document.getElementById("sidebarBackdrop").addEventListener("click", () => document.body.classList.remove("mobile-sidebar-open"));
document.querySelectorAll(".sidebar-nav .nav-link").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  if (link.dataset.page === "Reports & analytics") {
    const subnav = document.getElementById("reportsSubnav");
    const expanded = link.getAttribute("aria-expanded") !== "true";
    link.setAttribute("aria-expanded", String(expanded));
    subnav.hidden = !expanded;
    link.classList.toggle("active", expanded);
    if (expanded) document.getElementById("breadcrumbCurrent").textContent = link.dataset.page;
    return;
  }
  document.querySelectorAll(".sidebar-nav .nav-link").forEach(item => item.classList.remove("active"));
  link.classList.add("active");
  document.getElementById("breadcrumbCurrent").textContent = link.dataset.page;
  document.body.classList.remove("mobile-sidebar-open");
  if (link.dataset.page !== "Overview") showToast(`${link.dataset.page} section selected.`);
}));
document.querySelectorAll(".sidebar-subnav a").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  document.querySelectorAll(".sidebar-nav .nav-link").forEach(item => item.classList.remove("active"));
  const parentLink = document.querySelector('.sidebar-nav [data-page="Reports & analytics"]');
  parentLink.classList.add("active");
  parentLink.setAttribute("aria-expanded", "true");
  document.getElementById("breadcrumbCurrent").textContent = link.textContent;
  document.body.classList.remove("mobile-sidebar-open");
  document.getElementById(link.dataset.target).scrollIntoView({ behavior: "smooth", block: "start" });
}));
document.querySelectorAll("[data-page]").forEach(link => {
  if (link.closest(".sidebar-nav")) return;
  link.addEventListener("click", event => {
    event.preventDefault();
    document.getElementById("breadcrumbCurrent").textContent = link.dataset.page;
    showToast(`${link.dataset.page} selected.`);
  });
});
document.querySelectorAll("[data-message]").forEach(button => button.addEventListener("click", () => showToast(button.dataset.message)));
document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
  const dark = document.body.classList.contains("dark-mode");
  localStorage.setItem("northstar-theme", dark ? "dark" : "light");
  document.getElementById("themeToggle").innerHTML = `<i class="bi bi-${dark ? "sun" : "moon"}"></i>`;
  document.getElementById("themeToggle").setAttribute("aria-label", `Switch to ${dark ? "light" : "dark"} mode`);
  setupCharts();
});
if (localStorage.getItem("northstar-theme") === "dark") {
  document.body.classList.add("dark-mode");
  document.getElementById("themeToggle").innerHTML = '<i class="bi bi-sun"></i>';
  document.getElementById("themeToggle").setAttribute("aria-label", "Switch to light mode");
}
document.querySelectorAll(".period-button").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll(".period-button").forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  state.chartPeriod = button.dataset.period;
  setupCharts();
}));
document.querySelectorAll(".user-tab").forEach(button => button.addEventListener("click", () => {
  state.tab = button.dataset.userTab;
  state.page = 1;
  document.querySelectorAll(".user-tab").forEach(item => {
    const active = item === button;
    item.classList.toggle("active", active);
    item.setAttribute("aria-selected", String(active));
  });
  renderUsers();
}));
document.getElementById("userSearch").addEventListener("input", event => syncSearch(event.target.value));
document.getElementById("globalSearch").addEventListener("input", event => {
  document.getElementById("userSearch").value = event.target.value;
  syncSearch(event.target.value);
});
document.getElementById("statusFilter").addEventListener("change", event => { state.status = event.target.value; state.page = 1; renderUsers(); });
document.getElementById("roleFilter").addEventListener("change", event => { state.role = event.target.value; state.page = 1; renderUsers(); });
document.querySelectorAll(".sort-button").forEach(button => button.addEventListener("click", () => {
  const key = button.dataset.sort;
  if (state.sort === key) state.direction *= -1;
  else { state.sort = key; state.direction = 1; }
  document.querySelectorAll(".sort-button i").forEach(icon => { icon.className = "bi bi-arrow-down-up"; });
  button.querySelector("i").className = `bi bi-arrow-${state.direction === 1 ? "up" : "down"}`;
  renderUsers();
}));
document.getElementById("previousPage").addEventListener("click", () => { state.page--; renderUsers(); });
document.getElementById("nextPage").addEventListener("click", () => { state.page++; renderUsers(); });
document.getElementById("filterButton").addEventListener("click", () => {
  const filtering = Boolean(state.status || state.role);
  document.getElementById("statusFilter").value = "";
  document.getElementById("roleFilter").value = "";
  state.status = "";
  state.role = "";
  state.page = 1;
  renderUsers();
  showToast(filtering ? "Filters cleared." : "Use the status and role menus to filter users.");
});
document.getElementById("manageUsersButton").addEventListener("click", () => {
  document.querySelectorAll(".sidebar-nav .nav-link").forEach(item => item.classList.remove("active"));
  document.querySelector('.sidebar-nav [data-page="User management"]').classList.add("active");
  document.getElementById("breadcrumbCurrent").textContent = "User management";
  document.getElementById("users").scrollIntoView({ behavior: "smooth", block: "start" });
});
usersBody.addEventListener("click", event => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const user = userRecords.find(item => item.id === Number(button.dataset.id));
  if (!user) return;
  if (button.dataset.action === "view") openUserModal(user, "view");
  if (button.dataset.action === "edit") openUserModal(user, "edit");
  if (button.dataset.action === "delete") {
    const index = userRecords.findIndex(item => item.id === user.id);
    userRecords.splice(index, 1);
    renderUsers();
    showToast(`${user.name} was removed from the workspace.`);
  }
});
document.getElementById("saveUserButton").addEventListener("click", () => {
  if (state.modalMode === "invite") {
    const name = document.getElementById("editName");
    const email = document.getElementById("editEmail");
    const department = document.getElementById("editDepartment");
    if (![name, email, department].every(field => field.reportValidity())) return;
    if (userRecords.some(user => user.email.toLowerCase() === email.value.trim().toLowerCase())) {
      email.setCustomValidity("This email is already in the workspace.");
      email.reportValidity();
      email.addEventListener("input", () => email.setCustomValidity(""), { once: true });
      return;
    }
    const invitedUser = {
      id: Math.max(...userRecords.map(user => user.id), 0) + 1,
      name: name.value.trim(),
      email: email.value.trim(),
      role: document.getElementById("editRole").value,
      department: department.value.trim(),
      status: "Invited",
      lastLogin: "—",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=96&q=80",
      added: true
    };
    userRecords.unshift(invitedUser);
    state.tab = "all";
    state.page = 1;
    state.query = "";
    document.getElementById("userSearch").value = "";
    document.getElementById("globalSearch").value = "";
    document.querySelectorAll(".user-tab").forEach(tab => {
      const active = tab.dataset.userTab === "all";
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    userModal.hide();
    renderUsers();
    showToast(`Invitation sent to ${invitedUser.email}.`);
    return;
  }
  const user = userRecords.find(item => item.id === state.editingId);
  if (!user) return;
  const name = document.getElementById("editName");
  const email = document.getElementById("editEmail");
  const department = document.getElementById("editDepartment");
  if (![name, email, department].every(field => field.reportValidity())) return;
  user.name = name.value.trim();
  user.email = email.value.trim();
  user.role = document.getElementById("editRole").value;
  user.department = department.value.trim();
  user.status = document.getElementById("editStatus").value;
  userModal.hide();
  renderUsers();
  showToast(`${user.name}’s details were updated.`);
});
document.getElementById("inviteButton").addEventListener("click", () => openUserModal(null, "invite"));
document.getElementById("exportButton").addEventListener("click", () => {
  const rows = [["Name", "Email", "Role", "Department", "Status", "Last login"], ...getVisibleUsers().map(user => [user.name, user.email, user.role, user.department, user.status, user.lastLogin])];
  const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = "northstar-users.csv";
  anchor.click();
  URL.revokeObjectURL(url);
  showToast("User report exported successfully.");
});
document.getElementById("helpButton").addEventListener("click", () => showToast("Support is here to help — email support@northstar.io."));
document.getElementById("signOutButton").addEventListener("click", () => showToast("You’ve been signed out."));
document.getElementById("sidebarUser").addEventListener("click", () => showToast("You’ve been signed out."));
document.addEventListener("keydown", event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    document.getElementById("globalSearch").focus();
  }
  if (event.key === "Escape") document.body.classList.remove("mobile-sidebar-open");
});

window.setTimeout(() => {
  renderUsers();
  setupCharts();
}, 420);
