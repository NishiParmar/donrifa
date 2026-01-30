// Main react components
import React, { Component } from "react";

// Wrapper components
import Wrapper from "../../../hoc/wrapper";

// Redux Components
import { connect } from "react-redux";

// Material-UI Components
import { withStyles } from "@material-ui/core/styles";
import ExpansionPanel from '@material-ui/core/ExpansionPanel';
import ExpansionPanelDetails from '@material-ui/core/ExpansionPanelDetails';
import ExpansionPanelSummary from '@material-ui/core/ExpansionPanelSummary';
import Typography from '@material-ui/core/Typography';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import ProfileHeader from "../../../components/profile-header/ProfileHeader";

// material-ui styles
const styles = theme => ({
    root: {
        width: '100%',
    },
    heading: {
        fontSize: theme.typography.pxToRem(15),
        flexBasis: '33.33%',
        flexShrink: 0,
    },
    secondaryHeading: {
        fontSize: theme.typography.pxToRem(15),
        color: theme.palette.text.secondary,
    },
});

class HelpProfile extends Component {
    state = {
        expanded: null,
    };

    // Accrodian Open/Close
    handleChange = panel => (event, expanded) => {
        this.setState({
            expanded: expanded ? panel : false,
        });
    };

    render() {
        const { classes } = this.props;
        const { expanded } = this.state;

        return (
            <Wrapper>
                <div className="help_cotainer">
                    <div className="WishlistDetails">
                        <ProfileHeader name="Help Center" />

                        {/* Body Module */}
                        <div className="col-12 help_accrodian">
                            <div className={classes.root}>
                                <ExpansionPanel expanded={expanded === 'panel1'} onChange={this.handleChange('panel1')}>
                                    <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography className={classes.heading}>General settings</Typography>
                                    </ExpansionPanelSummary>
                                    <ExpansionPanelDetails>
                                        <Typography>
                                            Nulla facilisi. Phasellus sollicitudin nulla et quam mattis feugiat. Aliquam eget
                                            maximus est, id dignissim quam.
                                </Typography>
                                    </ExpansionPanelDetails>
                                </ExpansionPanel>
                                <ExpansionPanel expanded={expanded === 'panel2'} onChange={this.handleChange('panel2')}>
                                    <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography className={classes.heading}>Users</Typography>
                                    </ExpansionPanelSummary>
                                    <ExpansionPanelDetails>
                                        <Typography>
                                            Donec placerat, lectus sed mattis semper, neque lectus feugiat lectus, varius pulvinar
                                            diam eros in elit. Pellentesque convallis laoreet laoreet.
                                </Typography>
                                    </ExpansionPanelDetails>
                                </ExpansionPanel>
                                <ExpansionPanel expanded={expanded === 'panel3'} onChange={this.handleChange('panel3')}>
                                    <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography className={classes.heading}>Advanced settings</Typography>
                                    </ExpansionPanelSummary>
                                    <ExpansionPanelDetails>
                                        <Typography>
                                            Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit amet egestas
                                            eros, vitae egestas augue. Duis vel est augue.
                                </Typography>
                                    </ExpansionPanelDetails>
                                </ExpansionPanel>
                                <ExpansionPanel expanded={expanded === 'panel4'} onChange={this.handleChange('panel4')}>
                                    <ExpansionPanelSummary expandIcon={<ExpandMoreIcon />}>
                                        <Typography className={classes.heading}>Personal data</Typography>
                                    </ExpansionPanelSummary>
                                    <ExpansionPanelDetails>
                                        <Typography>
                                            Nunc vitae orci ultricies, auctor nunc in, volutpat nisl. Integer sit amet egestas
                                            eros, vitae egestas augue. Duis vel est augue.
                                </Typography>
                                    </ExpansionPanelDetails>
                                </ExpansionPanel>
                            </div>
                        </div>
                    </div>
                </div>

                <style>
                    {`
                        .WishlistDetails {
                            padding: 15px 20px;
                          }
                        
                        .UserCard h6 {
                            font-family: "Avenir" !important;
                            letter-spacing: 0.5px !important;
                            margin: 20px;
                            font-size: 20px;
                        }          
                        
                        .help_cotainer {
                            background: #fcfcfc;
                            min-height: 60vh;
                        }

                        :global(.help_accrodian > div > div) {
                            margin-bottom: 20px !important;
                        }
                    `}
                </style>
            </Wrapper >
        );
    }
}

const mapStateToProps = state => {
    return {
        selectedLang: state.selectedLang,
        locale: state.locale,
        userProfileData: state.userProfileData
    };
};

export default connect(mapStateToProps)(withStyles(styles)(HelpProfile));
