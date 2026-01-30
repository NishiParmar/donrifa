import React from "react";
import { makeStyles } from "@material-ui/core/styles";
import ListSubheader from "@material-ui/core/ListSubheader";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import Collapse from "@material-ui/core/Collapse";
import InboxIcon from "@material-ui/icons/MoveToInbox";
import DraftsIcon from "@material-ui/icons/Drafts";
import SendIcon from "@material-ui/icons/Send";
import ExpandLess from "@material-ui/icons/ExpandLess";
import ExpandMore from "@material-ui/icons/ExpandMore";
import StarBorder from "@material-ui/icons/StarBorder";

import _JSXStyle from "styled-jsx/style";

import Wrapper from "../../hoc/wrapper";
import CustomLink from "../../components/link/link";
import { THEME_COLOR, FONT_FAMILY, GREY_VARIANT_6 } from "../../lib/config";

const useStyles = makeStyles(theme => ({
  root: {
    width: "100%",
    maxWidth: 360,
    backgroundColor: theme.palette.background.paper,
    borderBottom: "0.1px solid #e6e6e6"
  },
  nested: {
    paddingLeft: theme.spacing(4)
  }
}));

export default function NestedList(props) {
  const classes = useStyles();
  const [open, setOpen] = React.useState(false);

  const handleClick = () => {
    setOpen(!open);
  };

  const { parent, childList, listAccessKey, parentClassName, listLink } = props;

  return (
    <Wrapper>
      <List
        component="nav"
        aria-labelledby="nested-list-subheader"
        className={classes.root}
      >
        <ListItem button onClick={handleClick}>
          <ListItemText primary={parent} className={parentClassName || ""} />
          {childList && childList.length > 0 ? (
            open ? (
              <ExpandLess />
            ) : (
              <ExpandMore />
            )
          ) : (
            ""
          )}
        </ListItem>

        <Collapse in={open} timeout="auto" unmountOnExit>
          {childList &&
            childList.map((data, dataIndex) => (
              <List component="div" disablePadding>
                <CustomLink href={listLink + data[listAccessKey]}>
                  <ListItem button className={classes.nested}>
                    <ListItemText primary={data[listAccessKey]} />
                  </ListItem>
                </CustomLink>
              </List>
            ))}
        </Collapse>
      </List>

      <style>
        {`
          :global(.parent-list span){
            border-bottom: 1px solid ${GREY_VARIANT_6};
            font-family: ${FONT_FAMILY};
            font-size: 12px;
            // font-weight: 500;
            margin: 0;
          }

        `}
      </style>
    </Wrapper>
  );
}
