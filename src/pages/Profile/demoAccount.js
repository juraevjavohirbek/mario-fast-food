export const demoCodeLength = 5;
const demoCodePattern = new RegExp(`^[0-9]{${demoCodeLength}}$`);

const accountPrefix = "mario-demo-account-v2:";
const sessionKey = "mario-demo-profile-v2";

try {
  for (let index = localStorage.length - 1; index >= 0; index--) {
    const key = localStorage.key(index);
    if (key?.startsWith("mario-demo-account:")) localStorage.removeItem(key);
  }
} catch {
  // Profile storage may be unavailable in the current browser.
}

try {
  sessionStorage.removeItem("mario-demo-profile");
} catch {
  // The previous session may be inaccessible.
}

function readAccount(phone) {
  const account = localStorage.getItem(accountPrefix + phone);
  return account ? JSON.parse(account) : null;
}

export function getDemoProfile() {
  const phone = sessionStorage.getItem(sessionKey);
  const account = phone && readAccount(phone);
  return account ? { name: account.name, phone } : null;
}

export function signOutDemoProfile() {
  sessionStorage.removeItem(sessionKey);
}

function normalizeName(name) {
  return name.trim().replace(/\s+/g, " ");
}

function normalizePhone(phone) {
  return phone.replace(/[+().\s-]/g, "");
}

async function derivePassword(password, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: Uint8Array.from(salt), iterations: 600_000, hash: "SHA-256" },
    key,
    256,
  );
  return Array.from(new Uint8Array(bits), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function findSignInAccount(identifier, password) {
  const phone = normalizePhone(identifier);
  const phoneAccount = readAccount(phone);
  if (phoneAccount && await derivePassword(password, phoneAccount.salt) === phoneAccount.passwordHash) {
    return { phone };
  }

  const name = normalizeName(identifier).toLowerCase();
  const keys = Array.from({ length: localStorage.length }, (_, index) => localStorage.key(index));
  let matchedPhone;
  for (const key of keys) {
    if (!key?.startsWith(accountPrefix)) continue;
    const candidatePhone = key.slice(accountPrefix.length);
    if (candidatePhone === phone) continue;
    const account = readAccount(candidatePhone);
    if (account?.name.toLowerCase() !== name) continue;
    if (await derivePassword(password, account.salt) !== account.passwordHash) continue;
    if (matchedPhone) return { error: "profileUsePhone" };
    matchedPhone = candidatePhone;
  }

  return matchedPhone ? { phone: matchedPhone } : { error: "profileInvalidLogin" };
}

export function checkDemoRegistration(formData) {
  const name = normalizeName(formData.get("name"));
  const phone = normalizePhone(formData.get("phone"));
  if (!name || !/^\d{7,15}$/.test(phone)) return { error: "profileInvalidDetails" };
  if (readAccount(phone)) return { error: "profileAlreadyRegistered" };
  return { name, phone };
}

async function registerAccount(formData, password) {
  const { name, phone, error } = checkDemoRegistration(formData);
  if (error) return { error };
  if (!demoCodePattern.test(formData.get("smsCode"))) return { error: "profileInvalidCode" };
  const salt = Array.from(crypto.getRandomValues(new Uint8Array(16)));
  const passwordHash = await derivePassword(password, salt);
  if (readAccount(phone)) return { error: "profileAlreadyRegistered" };
  localStorage.setItem(accountPrefix + phone, JSON.stringify({ name, salt, passwordHash }));
  return { phone };
}

export async function openDemoProfile(formData, registration) {
  const password = formData.get("password");
  const result = registration
    ? await registerAccount(formData, password)
    : await findSignInAccount(formData.get("identifier"), password);
  if (result.error) return result;
  sessionStorage.setItem(sessionKey, result.phone);
  return { profile: getDemoProfile() };
}
