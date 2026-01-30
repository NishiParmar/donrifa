// library import
import React from "react";

const SeachLocation = (props) => {
  let inputElement = null;
  const change = (e) => {
    props.onChange(e.target.value);
  };
  
  switch (props.type) {
    case "round":
      inputElement = (
        <div
          style={{
            width: props.width || "auto",
    
          }}
        >
          <div
            className={`input-group`}
            style={{
              border: "1px solid #D6D6DC",
              borderRadius: "250px",
              borderTopLeftRadius: "250px",
              borderBottomLeftRadius: "250px",
              height: "40px",
              backgroundColor: "#F5F4F4",
            }}
          >
            <div
              className="input-group-prepend pl-2 pr-1"
              onClick={props.preImageClick || ""}
            >
              <span
                style={{ marginTop: "9px", marginLeft: "7px" }}
              >
                <img
                  src={props.preImage}
                  height={props.preHeight || "18px"}
                  width={props.preWidth || "13px"}
                  alt=""
                />
              </span>
            </div>
            <input
              type="text"
              disabled={props.disabled || false}
              className={`border-0 rounded${props.inputClass || ""}`}
              autoComplete="off"
              placeholder={props.placeholder || "At 1 kl from you"}
              value={props.value}
              onChange={change}
              style={{
                position: "relative",
                width: props.placeholder_width || "",
                marginBottom: "0",
                color: "#BCBFD1",
                background: "#F5F4F4",
                fontSize: "11px",
              }}
              aria-label="Amount (to the nearest dollar)"
            />
            {props.postImage && (
              <div
                className="input-group-append bg-color-primary "
                style={{
                  border: `1px solid #6645ba`,
                  borderTopRightRadius: "250px",
                  borderBottomRightRadius: "250px",
                }}
              >
                <span className={`input-group-text pr-1 pt-2 pb-2`}>
                  <img
                    src={props.postImage}
                    height="7px"
                    width="15px"
                    style={{ marginRight: "20px" }}
                    className="ml-2 mr-2"
                    alt=""
                  />
                </span>
              </div>
            )}
          </div>
        </div>
      );
      break;
    default:
      inputElement = (
        <input
          type="text"
          className={props.inputClass}
          placeholder={props.placeholder}
          style={props.style}
          onChange={props.onChange}
          onFocus={props.show}
          onBlur={props.hide}
          autoComplete="off"
          value={props.value}
        />
      );
  }
  return <div className="w-100">{inputElement}</div>;
};

export default SeachLocation;