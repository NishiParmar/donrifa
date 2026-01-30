import React from "react";

const InputBox = (props) => {
  return <input type={props.type || 'text'} {...props} />;
};

export default InputBox;
