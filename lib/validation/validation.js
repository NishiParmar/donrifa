export const emailValidator = (input) => {
  // let pattern = /^([A-Za-z0-9_\-\.])+\@([A-Za-z0-9_\-\.])+\.([A-Za-z]{2,4})$/;
  let pattern =/^[a-zA-Z0-9_\-\+\.][\!\#\$\%\&\'\*\/\=\?\^\`\{\|]{0,1}([a-zA-Z0-9_\-\+\.][\!\#\$\%\&\'\*\/\=\?\^\`\{\|]{0,1})*[a-zA-Z0-9_\-\+\.]([a-zA-Z0-9_\-\+\.][\!\#\$\%\&\'\*\/\=\?\^\`\{\|]{0,1})*[a-zA-Z0-9_\-\+\.]([a-zA-Z0-9_\-\+\.][\!\#\$\%\&\'\*\/\=\?\^\`\{\|]{0,1})*[a-zA-Z0-9_\-\+\.]@[a-zA-Z0-9][-\.]{0,1}([a-zA-Z][-\.]{0,1})*[a-zA-Z0-9]\.[a-zA-Z0-9]{1,}([\.\-]{0,1}[a-zA-Z]){0,}[a-zA-Z0-9]{0,}$/;


  return pattern.test(input)
    ? true
    : input.length >= 1 && !pattern.test(input)
      ? false
      : true;
};

export const newEmailValidator = (input) => {
  var validRegex = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;

  return !!input.value.match(validRegex);
};

export const emailValidatorNew = (input) => {
  var validRegex = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)*$/;

  if (input.value.match(validRegex)) {

    return true;
  } else {
    return false;
  }
};
export const passwordValidator = (input) => {
  let pattern =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#\$%\^&\*])(?=.{8,})/;
  return pattern.test(input) ? true : false;
};

export const passwordlenValidator = (input) => {
  return input.length >= 4 ? true : false;
};

export const websiteValidator = (input) => {
  let pattern =
    /^(http:\/\/www\.|https:\/\/www\.|http:\/\/|https:\/\/)?[a-z0-9]+([\-\.]{1}[a-z0-9]+)*\.[a-z]{2,5}(:[0-9]{1,5})?(\/.*)?$/;

  return pattern.test(input) ? true : false;
};

export const requiredValidator = (input) => {
  if (input.value.length < 1) {
    return 0;
  } else {
    switch (input.name) {
      case "Email":
        if (!emailValidator(input.value)) return 2;
        break;
      case "email":
        if (!emailValidator(input.value)) return 2;
        break;
      case "Password":
        if (!passwordlenValidator(input.value)) return 3;
        break;
      case "Website":
        if (!websiteValidator(input.value)) return 4;
        break;

      case "contactPersonEmail":
        if (!emailValidator(input.value)) return 2;
        break;
    }
    return 1;
  }
};


export const TextValidatorNew = (event) => {
  var keyCode = event.keyCode ? event.keyCode : event.which;
  if (
    !(
      (keyCode >= 97 && keyCode <= 122) ||
      (keyCode >= 65 && keyCode <= 90) ||
      keyCode === 32 ||
      keyCode === 8
    )
  ) {
    event.preventDefault();
  }
};

export const TextValidator = (event) => {
  var keyCode = event.keyCode ? event.keyCode : event.which;

  if (
    !(
      (keyCode >= 97 && keyCode <= 122) ||
      (keyCode >= 65 && keyCode <= 90) ||
      (keyCode >= 48 && keyCode <= 57) ||
      keyCode === 32 ||
      keyCode === 8
    )
  ) {
    if (
      keyCode === 35 ||
      keyCode === 43 ||
      keyCode === 47 ||
      event.target.value.indexOf("!@") >= 0
    ) {
      event.preventDefault();
    }
  }
};

export const TextWithNumberValidator = (event) => {
  var keyCode = event.keyCode ? event.keyCode : event.which;

  if (
    !(
      (keyCode >= 97 && keyCode <= 122) ||
      (keyCode >= 65 && keyCode <= 90) ||
      (keyCode >= 48 && keyCode <= 57) ||
      keyCode === 32 ||
      keyCode === 8
    )
  ) {
    event.preventDefault();
  }
};

export const PureTextValidator = (event) => {
  var keyCode = event.keyCode ? event.keyCode : event.which;

  if (
    !(
      (keyCode >= 97 && keyCode <= 122) ||
      (keyCode >= 65 && keyCode <= 90) ||
      keyCode === 32 ||
      keyCode === 8
    )
  ) {
    event.preventDefault();
  }
};

export const NumberValidator = (event) => {
  let keyCode = event.keyCode ? event.keyCode : event.which;

  if (!(keyCode >= 48 && keyCode <= 57)) {
    event.preventDefault();
  }
};

export const matchPasswordValidator = (pass, confirmPass) => {
  return pass && confirmPass && pass === confirmPass;

  // return pass.localeCompare(confirmPass);

  // Returns -1 if str1 is sorted before str2
  // Returns 0 if the two strings are equal
  // Returns 1 if str1 is sorted after str2
};

export const validatePhoneNumber = (controlId) => {
  let phoneInput = document.getElementById(controlId);
  phoneInput
    ? phoneInput.addEventListener("keypress", (event) => {
      let keyCode = event.keyCode;
      if (!(keyCode >= 48 && keyCode <= 57)) {
        event.preventDefault();
      }
    })
    : "";
};

export const ValidateName = (input) => {
  let inputVal = input.target.value;
  let NamePattern = /^[a-zA-Z\s]*$/;
  return NamePattern.test(inputVal);
};




