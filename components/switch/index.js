import React from 'react'
import Switch from '@material-ui/core/Switch';
import { withStyles } from '@material-ui/core';
import Wrapper from '../../hoc/wrapper';
import { THEME_BG_COLOR, THEME_COLOR } from '../../lib/config';

const AntSwitch = withStyles((theme) => ({
    root: {
      width: 30,
      height: 16,
      padding: 0,
      display: 'flex'
    },
    switchBase: {
      padding: 2,
      color: theme.palette.grey[100],
      '&$checked': {
        transform: 'translateX(13px)',
        color: theme.palette.common.white,
        '& + $track': {
          opacity: 1,
          backgroundColor: `${THEME_COLOR}`,
          borderColor: theme.palette.primary.main
        }
      },
      '& + $track': {
        backgroundColor: `#cbcbcb`
    }
    },
    thumb: {
      width: 12,
      height: 12,
      boxShadow: 'none'
    },
    track: {
      border: `0px solid ${theme.palette.grey[500]}`,
      borderRadius: 16 / 2,
      opacity: 1,
      backgroundColor: '#F1F5FB'
    },
    checked: {}
  }))(Switch);
  
const SwitchToggle = (props) => {
  const { name, checked, onChange } = props;
  return (
    <Wrapper>
        <AntSwitch
          checked={checked}
          onChange={onChange}
          name={`${name} checkedC`}
        />
    </Wrapper>
  )
}

export default SwitchToggle;