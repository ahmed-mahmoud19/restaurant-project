export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validatePassword(password) {
  if (password.length < 6) return 'Password must be at least 6 characters'
  return null
}

export function validateRequired(value, label) {
  if (!value || !value.toString().trim()) return `${label} is required`
  return null
}

export function validatePhone(phone) {
  if (!phone) return null
  return /^[\d\s\+\(\)\-]{7,15}$/.test(phone) ? null : 'Invalid phone number'
}

export function validateZip(zip) {
  return /^\d{5}(-\d{4})?$/.test(zip) ? null : 'Invalid ZIP code'
}

export function validateCard(number) {
  const clean = number.replace(/\s/g, '')
  return /^\d{16}$/.test(clean) ? null : 'Invalid card number (16 digits required)'
}
