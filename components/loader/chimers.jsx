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
        <div className="mobile_loadingAnother w-100">
          <Box key={index} width={"100%"} marginRight={0.5} my={5}>
            {
              <Skeleton
                variant="rect"
                width={width || 260}
                height={height || 230}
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
        <CircleLoader {...props} />
      ))}
    </Grid>
  );
};

export default function SectionLoader(props) {
  const { type } = props;
  return (
    <Box overflow="hidden" clone>
      <Paper>
      <div className=" mobile_view">
        <Box px={4}>
          <MeadiLoader loading {...props} />
          {/* <MeadiLoader {...props} /> */}
        </Box>
        </div>
        <div className=" mobile_view">
          <Box px={4}>
            <MeadiLoader loading {...props} />

          </Box>
        </div>

      </Paper>
    </Box>
  );
}

MeadiLoader.propTypes = {
  loading: PropTypes.bool
};
