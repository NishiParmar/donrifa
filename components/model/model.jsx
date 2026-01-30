import React from "react";
import dynamic from "next/dynamic";

const Dialog = dynamic(
  () => import("@material-ui/core/Dialog"),
  { ssr: false }
);

class Model extends React.Component {
  render() {

    return (
      <div>
        <Dialog
          open={this.props.open}
          onClose={this.props.onClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          className={this.props.className || ""}
          disableScrollLock={this.props.isScroll ? false : true}
          PaperProps={
            this.props.id === "rulesModel"
              ? {
                style: {
                  height: "calc(100% - 20%)", // Adjust the height
                  overflowY: "auto", // Enable vertical scrolling
                },
              }
              : {}
          }
        >
          {this.props.children}
        </Dialog>
      </div>
    );
  }
}

export default Model;