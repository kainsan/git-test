function greet(name) {
  return `Hello, ${name}!`;
}

function formatUser(name, role) {
  return `${name} (${role})`;
}

function printUsers(users) {
  users.forEach((user, index) => {
    console.log(`Khanh Admin ${index + 1}: ${formatUser(user.name, user.role)}`);
  });
}

const users = [
  { name: "Git", role: "version control" },
  { name: "Commit", role: "history snapshot" },
  { name: "Branch", role: "parallel work" },
];

console.log(greet("Git"));
printUsers(users);
