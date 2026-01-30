import React, { Component } from 'react'
import Wrapper from '../../hoc/wrapper'
import ReactDOM from "react-dom";
import { withStyles } from "@material-ui/core/styles";
import Input from "@material-ui/core/Input";
import OutlinedInput from "@material-ui/core/OutlinedInput";
import FilledInput from "@material-ui/core/FilledInput";
import InputLabel from "@material-ui/core/InputLabel";
import MenuItem from "@material-ui/core/MenuItem";
import FormHelperText from "@material-ui/core/FormHelperText";
import FormControl from "@material-ui/core/FormControl";
import Select from "@material-ui/core/Select";

const MenuProps = {
    getContentAnchorEl: null,
    anchorOrigin: {
      // vertical: "top",
      // horizontal: "left"
      vertical: "bottom",
      horizontal: "left"
    }
  };
  
  const styles = theme => ({
    root: {
      display: "flex",
      flexWrap: "wrap"
    },
    formControl: {
      margin: theme.spacing.unit,
      minWidth: 120
    },
    selectEmpty: {
      marginTop: theme.spacing(2)
    }
  });
  
export class materialUISelect extends Component {
    state = {
        age: "",
        name: "hai",
        labelWidth: 0
      };
      
    componentDidMount() {
        this.setState({
          labelWidth: ReactDOM.findDOMNode(this.InputLabelRef).offsetWidth
        });
    }

    handleChange = event => {
        this.setState({ [event.target.name]: event.target.value });
      };
    

  render() {
    const { classes, options, inputLabel, onChange, value } = this.props;

    return (
      <Wrapper>
        <FormControl variant="outlined" className={classes.formControl}>
          <InputLabel
            ref={ref => {
              this.InputLabelRef = ref;
            }}
            htmlFor="outlined-age-simple"
          >
            {inputLabel}
          </InputLabel>
          <Select
            value={value}
            onChange={onChange}
            input={
              <OutlinedInput
                labelWidth={this.state.labelWidth}
                name="age"
                id="outlined-age-simple"
              />
            }
            MenuProps={MenuProps}
          >
            {options.map((option, index) => (
                <MenuItem key={"name-shared" + index} value={option.value} option={option}>
                {option.label}
                </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Wrapper>
    )
  }
}

export default withStyles(styles)(materialUISelect);