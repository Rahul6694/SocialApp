export const isValidForm = (form = {}) => {
  let valid = true;
  for (const field in form) {
    if (Object.hasOwnProperty.call(form, field)) {
      const error = form[field];
      valid = valid && !error;
    }
  }
  return valid;
};

export const getExtension = (phone) => {
  const match = phone?.match(/x(\d+)/i);
  return match ? match[1] : null;
};