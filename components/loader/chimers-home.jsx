import React from "react";
import PropTypes from "prop-types";
import Paper from "@material-ui/core/Paper";
import Grid from "@material-ui/core/Grid";
import Box from "@material-ui/core/Box";
import Skeleton from "@material-ui/lab/Skeleton";

// call this component for thick line chimers
export const SingleLineLoader = props => {
    return <Skeleton {...props} />;
};

// call this component for thin line chimers
export const SingleThinLineLoader = props => {
    return props.count ? (
        Array.from(new Array(props.count)).map(() => <Skeleton {...props} />)
    ) : (
        <Skeleton {...props} />
    );
};

export const CircleLoader = props => {
    const { height, width, otherStyle } = props;
    return (
        <Skeleton
            variant="circle"
            width={width || 40}
            height={height || 40}
            style={otherStyle ? { ...otherStyle } : {}}
        />
    );
};

// call this components for rendering card chimers
function MeadiLoader(props) {
    const { loading = false, boxCount, width, height } = props;

    return (
        <Grid container wrap="nowrap">
            {(loading
                ? Array.from(new Array(boxCount || 4))
                : Array.from(new Array(boxCount || 4))
            ).map((item, index) => (
                <div className="px-3" key={index}>
                    <Box  width={"100%"} marginRight={0.5} my={5}>
                        {
                            <Skeleton
                                variant="rect"
                                width={width || 470}
                                height={height || 470}
                            />
                        }

                        {
                            <React.Fragment>
                                <Skeleton />
                                <Skeleton width="60%" />
                            </React.Fragment>
                        }
                    </Box>
                </div>

            ))}
        </Grid>
    );
}

export const CircleLoaderChimer = props => {
    const { boxCount } = props;
    return (
        <Grid container wrap="nowrap">
            {Array.from(new Array(boxCount || 4)).map(() => (
                <CircleLoader {...props} key={index}/>
            ))}
        </Grid>
    );
};

export default function SectionLoader(props) {
    const { type } = props;
    return (
        <div className="pb-5" style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div className="pb-5">
                <Skeleton
                    variant="rect"
                    width={1470}
                    height={470}
                />
            </div>

            <Box overflow="hidden" clone>
                <Paper>
                    <Box px={4}>
                        <MeadiLoader loading {...props} />
                        {/* <MeadiLoader {...props} /> */}
                    </Box>


                </Paper>
            </Box>
        </div>

    );
}

MeadiLoader.propTypes = {
    loading: PropTypes.bool
};
