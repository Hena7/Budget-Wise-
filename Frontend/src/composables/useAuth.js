import { ref, computed } from "vue";

const USERS_KEY = "budgetwise_users";
const CURRENT_USER_KEY = "budgetwise_current_user";

// Get all users from localStorage
const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);
  return users ? JSON.parse(users) : [];
};

// Save users to localStorage
const saveUsers = (users) => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

// Current user state
const currentUser = ref(null);

// Load current user on initialization
const loadCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);
  if (user) {
    currentUser.value = JSON.parse(user);
  }
};

// Initialize
loadCurrentUser();

export function useAuth() {
  const isAuthenticated = computed(() => currentUser.value !== null);

  const register = (name, email, password) => {
    const users = getUsers();

    // Check if user already exists
    const existingUser = users.find((u) => u.email === email);
    if (existingUser) {
      throw new Error("User with this email already exists");
    }

    // Create new user
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, // Note: In production, this should be hashed
      createdAt: new Date().toISOString(),
    };

    users.push(newUser);
    saveUsers(users);

    // Auto login after registration
    login(email, password);

    return newUser;
  };

  const login = (email, password) => {
    const users = getUsers();
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      throw new Error("Invalid email or password");
    }

    currentUser.value = user;
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));

    return user;
  };

  const logout = () => {
    currentUser.value = null;
    localStorage.removeItem(CURRENT_USER_KEY);
  };

  return {
    currentUser,
    isAuthenticated,
    register,
    login,
    logout,
  };
}
