export const VALIDATE = {
  EMAIL:
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
  PASSWORD: /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/,
};

export const validators = {
    validateEmail : (email) => {
        if (!email || email.trim() === '') {
          return 'Email field is required.';
        }
        if (!VALIDATE.EMAIL.test(email)) {
          return 'Email field is invalid.';
        }
        return null;
      },
    validatePassword : (password) => {
        if (!password || password.trim() === '') {
          return 'Password field is required.';
        }
        if (password.length < 6) {
          return 'Password must be at least 6 characters.';
        }
        return null;
      },
}

