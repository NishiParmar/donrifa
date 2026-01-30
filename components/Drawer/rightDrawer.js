import React from "react";
import _JSXStyle from "styled-jsx/style";
import PropTypes from "prop-types";
import { withStyles } from "@material-ui/core";
import Drawer from "@material-ui/core/Drawer";
import Wrapper from "../../hoc/wrapper";

const styles = () => ({
  root: {
    width: "100%",
  }
});

class MainDrawer extends React.Component {
  render() {
    const { classes } = this.props
    return (
      <Wrapper>
      <div className="w-100">
        <Drawer
          open={this.props.open}
          onOpen={this.props.onOpen}
          onClose={this.props.onClose}
          anchor="right"
          classes={{
            paperAnchorRight: classes.root,
          }}
        >
          <div tabIndex={0} role="button" onClose={this.props.onClose}>
            {this.props.children}
          </div>
        </Drawer>
      </div>
    </Wrapper>
    );
  }
}

MainDrawer.propTypes = {
  classes: PropTypes.object.isRequired
};

export default withStyles(styles)(MainDrawer);
