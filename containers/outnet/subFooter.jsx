import React from 'react'
import Wrapper from '../../hoc/wrapper'

const SubFooter = () => {
    return (
        <Wrapper>
            <div className="bottom_container">
                <div className="row">
                <div className="col-12 col-md-12 col-lg-6 bottom_left">
                    <div className="row">
                    <div className="col-6"><h3>NET-A-PORTER</h3></div>
                    <div className="col-6"><h3>MR PORTER</h3></div>
                    </div>
                </div>
                <div className="col-12 col-md-12 col-lg-6">
                    <div className="bottom_right">
                    <p>© 2009 - 2021 THE OUTNET, part of YOOX NET-A-PORTER GROUP.</p>
                    <p>
                        The individuals featured on this site do not endorse THE OUTNET
                        or the products shown.
                    </p>
                    </div>
                </div>
                </div>
            </div>
        </Wrapper>
    )
}

export default SubFooter
