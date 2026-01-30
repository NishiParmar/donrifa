import React from 'react'
import Wrapper from '../../hoc/wrapper';
import { FONT_FAMILY3_REGULAR, FONT_FAMILY_LIGHT, FONT_FAMILY_NEWS } from '../../lib/config';
import { connect } from 'react-redux';

 const Tuneway = (props) => {
    const {locale} = props;
    return (
        <Wrapper>
            <div className={"col-12 px-0 pb-0 sale_title_container"}>
                <div className='tune_title text-center'>
                    <h5>{locale?.TuneInto}</h5>
                    <p className='tune_dec'>
                        {locale?.TuneVisit}
                    </p>
                </div>
                <div className='row tune_line'>
                    <marquee  direction="left" >
                        <div className='d-flex'>
                            <h4 className='p-2'>{locale?.TuneLine}</h4>
                            <h4 className='p-2'>   </h4>
                            <h4 className='p-2'>{locale?.TuneLine}</h4>
                        </div>

                    </marquee>
                                    
                </div>
                
            </div>
    
            <style jsx>{`
                .tune_dec {
                    padding-top:20px;
                    padding-bottom:40px;
                    color:#717171;
                    font-size:15px;
                    font-family: ${FONT_FAMILY_NEWS} !important;
                }
                .tune_title h5{
                    color:#717171;
                    font-family: ${FONT_FAMILY3_REGULAR} !important;
                    text-transform: uppercase;
                    font-size:24px
                }
                .tune_line {
                    background:#f7d046;
                    color:#fff;
                    font-weight:bold;
                    dispaly:flex;
                }
            `}</style>
        </Wrapper>
        );
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
  };
};
export default connect(mapStateToProps)(Tuneway);
