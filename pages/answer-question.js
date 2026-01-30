import React from "react";
import { getLocalStorage } from "../lib/session";
import Header from "../containers/header/header";
import NewMegaMenu  from "../containers/mega-menu/home-megaMenu";
import { getMegaMenu } from "../services/menu";
import { connect } from "react-redux"
import Context from "../context/context";
import AnswersQ from "../containers/answer-q/answer-q"
import { SET_MEGA_MENU_DATA } from "../redux/actions/actionTypes";
class AnswerQuation extends React.Component {
    state = {
        header: ''
    }
    // Get Mega Menu Details New API Call
    handleMegaMenu = () => {
        if(this.props.megaMenu && this.props.megaMenu.length > 0){
            this.setState({
              menu: this.props.megaMenu,
            });
          } else {
              getMegaMenu()
                  .then((data) => {
                    this.props.dispatch({type: SET_MEGA_MENU_DATA, data: data?.data?.data});
                      this.setState({
                          menu: data && data.data && data.data.data ? data.data.data : [],
                      });
                  })
                  .catch((err) => {
                      this.setState({
                          menu: [],
                      });
                  });
          }
    };
    componentDidMount = () => {
        this.handleMegaMenu(); // Get Mega Menu Details New API Call
        this.setState({
            header: JSON.parse(getLocalStorage("header")) || {},
        });
    }
    render() {
        const { header, menu } = this.state;
        return (
            <>
                <Context.Provider value={{ locale: this.props.locale }}>
                    <Header
                        ecomProduct={true}
                        newEcom={true}
                        ecomheader={header}
                        menu={menu}

                    />
                    <NewMegaMenu menu={menu} newEcom={true} />
                   <AnswersQ/>
                </Context.Provider>

            </>
        )
    }
}


const mapStateToProps = (state) => {
    return {
        megaMenu: state.megaMenu,
        selectedLang: state.selectedLang,
        locale: state.locale,
        cartProducts: state.cartProducts,
        myCart: state.myCart,
        userProfileData: state.userProfileData,
    };
};

export default connect(mapStateToProps)(AnswerQuation);