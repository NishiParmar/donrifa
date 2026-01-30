// Main react Components
import React from "react";

// Imported Components
import CircularUnderLoad from "../../components/loader/circular-loader";

const MobileLoader = () => {
  return (
    <div className="text-center">
      <CircularUnderLoad
        loaderStyle={{
          width: "42px",
          height: "42px",
          position: "fixed",
          zIndex: 999,
          background: "#fff",
          borderRadius: "50%",
          padding: "8px",
          boxShadow: "1px 0px 7px 4px rgba(0,0,0,0.2)",
          marginLeft: "-25px",
          textAlign: "center"
        }}
      />
    </div>
  );
};

export default MobileLoader;
