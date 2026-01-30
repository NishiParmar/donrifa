import React from "react";
import PropTypes from "prop-types";
// import "./chatDrawerV2.scss";
import Drawer from "@material-ui/core/Drawer";

class ChatDrawerV2 extends React.Component {
  render() {
    return (
      <Drawer className="chatDrawerV2" open={this.props.open} onOpen={this.props.onOpen} onClose={this.props.onClose} anchor="right">
        <div tabIndex={0} role="button"  onClose={this.props.onClose}>
          {this.props.children}
        </div>
      </Drawer>
    );
  }
}

ChatDrawerV2.propTypes = {
  classes: PropTypes.object.isRequired,
};

export default ChatDrawerV2;
