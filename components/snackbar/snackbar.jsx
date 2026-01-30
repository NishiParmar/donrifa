import React from "react";
import PropTypes from "prop-types";
import clsx from "clsx";
import CheckCircleIcon from "@material-ui/icons/CheckCircle";
import ErrorIcon from "@material-ui/icons/Error";
import InfoIcon from "@material-ui/icons/Info";
import CloseIcon from "@material-ui/icons/Close";
import green from "@material-ui/core/colors/green";
import amber from "@material-ui/core/colors/amber";
import IconButton from "@material-ui/core/IconButton";
import Snackbar from "@material-ui/core/Snackbar";
import SnackbarContent from "@material-ui/core/SnackbarContent";
import WarningIcon from "@material-ui/icons/Warning";
import Slide from "@material-ui/core/Slide";
import { makeStyles } from "@material-ui/core/styles";
import { connect } from "react-redux";
import { SAVE_SNAKEBAR_CONFIG_FUNCTION } from "../../redux/actions/actionTypes";

const variantIcon = {
  success: CheckCircleIcon,
  warning: WarningIcon,
  error: ErrorIcon,
  info: InfoIcon,
  default: InfoIcon,
};

const useStyles1 = makeStyles((theme) => ({
  success: {
    backgroundColor: green[600],
  },
  error: {
    backgroundColor: theme.palette.error.dark,
  },
  info: {
    backgroundColor: theme.palette.primary.dark,
  },
  warning: {
    backgroundColor: amber[700],
  },
  default: {
    backgroundColor: "rgb(50, 50, 50)",
  },
  icon: {
    fontSize: 20,
  },
  iconVariant: {
    opacity: 0.9,
    marginRight: theme.spacing(1),
    fontFamily: "Poppins",
  },
  message: {
    fontFamily: "Poppins",
    display: "flex",
    alignItems: "center",
  },
}));

function TransitionDown(props) {
  return <Slide {...props} direction="down" />;
}

function MySnackbarContentWrapper(props) {
  const classes = useStyles1();
  const { className, message, onClose, variant, ...other } = props;
  const Icon = variantIcon[variant];

  return (
    <SnackbarContent
      className={clsx(classes[variant], className)}
      aria-describedby="client-snackbar"
      TransitionComponent={<TransitionDown />}
      message={
        <span id="client-snackbar" className={classes.message}>
          <Icon className={clsx(classes.icon, classes.iconVariant)} />
          {message}
        </span>
      }
      action={[
        <IconButton
          key="close"
          aria-label="Close"
          color="inherit"
          onClick={onClose}
        >
          <CloseIcon className={classes.icon} />
        </IconButton>,
      ]}
      {...other}
    />
  );
}

MySnackbarContentWrapper.propTypes = {
  className: PropTypes.string,
  message: PropTypes.node,
  onClose: PropTypes.func,
  variant: PropTypes.oneOf(["success", "warning", "error", "info", "default"])
    .isRequired,
};

const useStyles2 = makeStyles((theme) => ({
  margin: {
    margin: theme.spacing(1),
  },
}));

class CustomSnackbars extends React.Component {
  state = {
    open: !!this.props.defaultOpen,
  };

  show = () => {
    this.setState({ open: true });
  };

  hide = () => {
    this.setState({ open: false });

  };

  componentDidMount = () => {
    this.props.onRef ? this.props.onRef(this) : "";
  };

  render() {
    const { vertical='top', horizontal='center', message, variant, timeout } = this.props;
    const { open } = this.state;

    return (
      <div>
        <Snackbar
          anchorOrigin={{
            vertical: vertical || "bottom",
            horizontal: horizontal || "left",
          }}
          open={open}
          autoHideDuration={timeout || 2000}
          onClose={this.hide}
        >
          <MySnackbarContentWrapper
            onClose={this.hide}
            variant={variant}
            message={message}
          />
        </Snackbar>
      </div>
    );
  }
}

export default CustomSnackbars;
