export function isValidBase32Secret(secret: string): boolean {
  const value = secret
    .replace(/\s/g, "")
    .toUpperCase();

  if (!value) {
    return false;
  }

  if (!/^[A-Z2-7]+=*$/.test(value)) {
    return false;
  }

  const paddingIndex = value.indexOf("=");

  if (paddingIndex !== -1) {
    const padding = value.slice(paddingIndex);

    if (!/^=+$/.test(padding)) {
      return false;
    }
  }

  return true;
}