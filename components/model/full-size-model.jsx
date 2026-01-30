import React from "react";
import Dialog from "@material-ui/core/Dialog";
import { withStyles } from "@material-ui/core/styles";

const styles = theme => ({
    dialogCustomizedWidth: {
      'max-width': '80%'
    }
  });
class Model extends React.Component {
    
  render() {
    return (
      <div>
        <Dialog
          open={this.props.open}
          onClose={this.props.onClose}
          aria-labelledby="alert-dialog-title"
          aria-describedby="alert-dialog-description"
          disableScrollLock={true}
          fullWidth={true}
maxWidth = {'md'}
        >
          {this.props.children}
        </Dialog>
      </div>
    );
  }
}

export default Model;
