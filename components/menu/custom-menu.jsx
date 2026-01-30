import React from 'react';

const CustomMenu = ({ children, menuLabel }) => {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const menuListRef =  React.useRef(null);

    const handleOpenMenu = () => {
        setMenuOpen(true);
    }
    const handleCloseMenu = () => {
        setMenuOpen(false);
    }
    return (
        <>
        <div className="position-relative" ref={menuListRef}>
             <div className='menu__button' onClick={handleOpenMenu}>{menuLabel}</div>
                {
                    menuOpen && (
                        <>
                        <div className="bg__overlay" onClick={handleCloseMenu}/>
                        <div className="menu__arrow"></div>
                        <div className="menu__children">
                            {children}
                        </div>
                        </>
                    )
                }
        </div>
            <style jsx="true">{
                `
        .menu__button {
            box-shadow: none;
            text-transform: capitalize;
            cursor: pointer;
            background: #ffffff!important;
            color: rgba(0, 0, 0, 0.87);
            padding: 6px 16px;
            font-size: 0.875rem;
            min-width: 64px;
            box-sizing: border-box;
            transition: background-color 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,box-shadow 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms,border 250ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
            font-family: "Roboto", "Helvetica", "Arial", sans-serif;
            // font-weight: 500;
            line-height: 1.75;
            border-radius: 4px;
            letter-spacing: 0.02857em;
            border: 0;
            margin: 0;
            outline: 0;
            display: inline-flex;
            position: relative;
            align-items: center;
            user-select: none;
            vertical-align: middle;
            -moz-appearance: none;
            justify-content: center;
            text-decoration: none;
            -webkit-appearance: none;
            -webkit-tap-highlight-color: transparent;
        }

        .menu__children {
            background: white;
            position: absolute;
            right: 0;
            top: 125%;
            z-index: 101;
        }
        .bg__overlay {
            position: fixed;
            z-index: 100;
            background-color: rgba(0,0,0,.3)!important;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
        }
        .menu__arrow {
            position: absolute;
            width: 20px;
            height: 20px;
            -webkit-transform: rotate(45deg) translateY(-50%);
            -moz-transform: rotate(45deg) translateY(-50%);
            -ms-transform: rotate(45deg) translateY(-50%);
            -o-transform: rotate(45deg) translateY(-50%);
            transform: rotate(45deg) translateY(-50%);
            background: white;
            z-index: 101;
            top: 125%;
            right: 50%;
          }
        `}</style>
        </>
    )
}

export default CustomMenu;