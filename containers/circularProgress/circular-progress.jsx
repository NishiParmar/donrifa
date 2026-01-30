import React from 'react'

import { buildStyles, CircularProgressbarWithChildren } from 'react-circular-progressbar'
import Wrapper from '../../hoc/wrapper';
import RadialSeparators from './seprator'

const CircularProgressBar = (props) => {
    const {percentage} = props;
    return(
        <Wrapper>
            <CircularProgressbarWithChildren
                value={percentage}
                text={`${percentage}%`}
                strokeWidth={15}
                styles={buildStyles({
                    strokeLinecap: "butt",
                    pathColor:"#2F2F2F",
                    trailColor:"#BE9E09",
                    textColor:"#000",
                })}
                >
                <RadialSeparators
                    count={10}
                    style={{
                    background: "#F6CB02",
                    width: "3px",
                    // This needs to be equal to props.strokeWidth
                    height: `${15}%`
                    }}/>
                                    
            </CircularProgressbarWithChildren>

        </Wrapper>
    )
}



export default CircularProgressBar