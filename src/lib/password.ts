const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const LENGTH = 16;
// The largest multiple of the alphabet size that fits in a byte. Bytes at or above it are dropped,
// so every character is equally likely (no modulo bias).
const BYTE_LIMIT = 256 - (256 % ALPHABET.length);

/**
 * A random 16-character temporary password of letters and digits, from `crypto.getRandomValues`.
 * Pure and isomorphic: the admin forms call it in the browser for their "Generate" button.
 */
export function generateTempPassword(): string {
  let password = "";
  while (password.length < LENGTH) {
    const bytes = crypto.getRandomValues(new Uint8Array(LENGTH * 2));
    for (const byte of bytes) {
      if (byte < BYTE_LIMIT && password.length < LENGTH) password += ALPHABET[byte % ALPHABET.length];
    }
  }
  return password;
}
