export let currentUser = null;

// Load user from localStorage on start
export function loadAuth() {
  const savedUser = localStorage.getItem('forgefit_user');
  if (savedUser) {
    currentUser = JSON.parse(savedUser);
  }
}

export function login(email, password) {
  // Fake users (في الواقع هتكون API)
  const fakeUsers = [
    { id: 1, name: "Ahmed Ali", email: "ahmed@example.com", password: "123456" },
    { id: 2, name: "Sara Mohamed", email: "sara@example.com", password: "123456" }
  ];

  const user = fakeUsers.find(u => u.email === email && u.password === password);
  
  if (user) {
    currentUser = { id: user.id, name: user.name, email: user.email };
    localStorage.setItem('forgefit_user', JSON.stringify(currentUser));
    return { success: true, user: currentUser };
  }
  return { success: false, message: "Invalid email or password" };
}

export function register(name, email, password) {
  // هنا في الواقع هتبعت لـ backend
  currentUser = { id: Date.now(), name, email };
  localStorage.setItem('forgefit_user', JSON.stringify(currentUser));
  return { success: true, user: currentUser };
}

export function logout() {
  currentUser = null;
  localStorage.removeItem('forgefit_user');
}

export function isLoggedIn() {
  return currentUser !== null;
}