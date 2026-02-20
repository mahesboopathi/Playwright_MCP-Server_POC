export function generateRandomEmail() {
  return `user_${Math.floor(Math.random() * 100000)}@example.com`;
}
