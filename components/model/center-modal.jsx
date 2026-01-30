import React from "react";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core/styles";
import Modal from "@material-ui/core/Modal";

function getModalStyle(width, borderRadius) {
  const top = 50;
  const left = 50;
  return {
    width: width,
    top: `${top}%`,
    left: `${left}%`,
    borderRadius: borderRadius ? borderRadius : "5px",
    transform: `translate(-${top}%, -${left}%)`,
  };
}

const styles = (theme) => ({
  paper: {
    position: "absolute",
    backgroundColor: theme.palette.background.paper,
    boxShadow: theme.shadows[5],
    outline: "none",
    fontFamily: "Product Sans",
  },
});

class MAT_UI_Modal extends React.Component {
  constructor(props) {
    super(props);
    this._isMounted = false;
  }

  componentDidMount() {
    this._isMounted = true;
  }
  componentWillUnmount() {
    this._isMounted = false;
  }
  render() {
    const { classes } = this.props;

    return (
      <div>
        <Modal
          aria-labelledby="simple-modal-title"
          aria-describedby="simple-modal-description"
          open={this.props.isOpen}
          onClose={this.props.toggle}
          disableEscapeKeyDown={
            this.props.disableEscapeKeyDown
              ? this.props.disableEscapeKeyDown
              : false
          }
          disableBackdropClick={
            this.props.disableEscapeKeyDown
              ? this.props.disableEscapeKeyDown
              : false
          }
        >
          <div
            style={getModalStyle(this.props.width, this.props.borderRadius)}
            className={classes.paper}
          >
            {this.props.children}
          </div>
        </Modal>
      </div>
    );
  }
}

MAT_UI_Modal.propTypes = {
  classes: PropTypes.object.isRequired,
};

// We need an intermediary variable for handling the recursive nesting.
const _MAT_UI_Modal = withStyles(styles)(MAT_UI_Modal);

export default _MAT_UI_Modal;
