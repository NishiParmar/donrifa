import React, {useState} from 'react'
import Wrapper from '../../../../hoc/wrapper'
import _JSXStyle from "styled-jsx/style";

import Radio from '@material-ui/core/Radio';

const options = [
  {
    name: "Urgent",
    id: 0
  },
  {
    name: "High",
    id: 1
  },
  {
    name: "Normal",
    id: 2
  },
  {
    name: "Low",
    id: 3
  }
]
const PriorityOptions = (props) => {
  const [selectedValue, setRadioValue] = useState(props.selectedValue ? props.selectedValue : "")
  const handleRadioChange = (type) => {
    setRadioValue(type.name)
    props.selectionPriority && props.selectionPriority(type.name)
    props.handlePriorityDrawer && props.handlePriorityDrawer()
  }

  return (
    <Wrapper>
      <div>
        <div className='priorityHeading'>Select Priority</div>
        {options && options.map((type, index) => (
          <div 
            className='col-12' 
            onClick={() => handleRadioChange(type)}
          >
            <div
              className='py-2'
              style={{
                borderBottom: index < options.length - 1 ? "1px solid #C9CBDD" : ""
              }}
            >
              <span className='priorityRadio'>
                <Radio 
                  name={type.name} 
                  value={type.name}
                  checked={selectedValue == type.name}
                />
              </span>
              <label
                style={{
                  color: index == 0 ? "#FC2626" : index == 1 ? "#1B64ED" : index == 2 ? "#23C40D" : index == 3 ? "#ECBD1B" : "#000"
                }}
                className="labelCss"
              >{type.name}</label>
            </div>
          </div>
        ))}
      </div>
      <style jsx>{`
      .priorityHeading {
        font-size: 17px;
        //font-weight: 600;
        border-bottom: 1px solid #c9cbdd;
        padding: 20px 15px 15px;
      }
      .labelCss {
        font-size: 15px;
        // font-weight: 500;
      }
      `}</style>
    </Wrapper>
  )
}

export default PriorityOptions