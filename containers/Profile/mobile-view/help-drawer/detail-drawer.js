import React from 'react'
import moment from "moment";
import _JSXStyle from "styled-jsx/style";
import Wrapper from '../../../../hoc/wrapper'
import { RIGHTARROW } from '../../../../lib/config'
import StaticMobileHeader from '../../../header/static-mobile-header'

const DetailDrawer = (props) => {
  const { chatData, locale} = props
  return (
    <Wrapper>
      <StaticMobileHeader
        img={RIGHTARROW} 
        HeaderName={(
          Object.keys(chatData)?.length > 0 && <div>
            <p className="issueHeading">{locale?.IssueID} : <span style={{fontWeight: "600", color: "#000"}}>{chatData?.ticket_id}</span></p>
            <p className="dateCss">{moment(new Date(Number(chatData?.timeStamp) * 1000)).format("D MMM YYYY, hh:mm a")}</p>
          </div>
        )}
        onClose={props.handleDetailDrawer}
      />

      <div className='contentWrapper'>
          <p className='priorityLabel'>
            {locale?.Priority} : <span>{chatData?.priority}</span>
          </p>
      </div>
      <style jsx>{`
        .contentWrapper {
          width: 100vw;
          padding: 75px 15px;
        }
        .priorityLabel {
          color: #8d8d8d;
          font-size: 15px;
          //font-weight: 600; 
        }
        .issueHeading {
          font-size: 15px;
          margin: 0;
        }
        .dateCss {
          color: #646464;
          font-size: 12px;
          margin: 0;
        }
      `}</style>
    </Wrapper>
  )
}

export default DetailDrawer