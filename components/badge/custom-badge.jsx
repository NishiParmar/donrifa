import React from 'react';

const CustomizedBadges = (props) => {
    const { badgeContent = 0 } = props;
    return (
        <>
        <div className="badge__parent">
            <div className="position-relative">
                {!!+badgeContent && (
                <span className="position-absolute d-inline-flex justify-content-center align-items-center rounded-circle badge__count">
                    {+badgeContent}
                </span>
                )}
                {props.children}
            </div>
        </div>
        <style jsx="true">{`
        .badge__count {
            background-color: var(--theme-color);
            aspect-ratio: 1;
            min-width: 18px;
            color: var(--black-color);
            border-color: white;
            font-family: "Roboto", "Helvetica", "Arial", sans-serif;
            font-size: 0.75rem;
            top: 2px;
            right: 0;
            transform: scale(1) translate(50%, -50%);
            box-sizing: border-box;
            line-height: 1;
        }

        @media (min-width: 960px) {
            .badge__count {
                right: 2px;
                height: 16px !important;
                font-size: 8px;
                min-width: 16px !important;
            
            }
            
        }
        @media (min-width: 576px) {
            .badge__parent {
                margin: 8px;
                // padding: 12px;
            }  
        }
        `}</style>
        </>
    )
}

export default CustomizedBadges;