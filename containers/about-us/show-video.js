import React from "react";
import _JSXStyle from "styled-jsx/style";

// wrapping component
import Wrapper from "../../hoc/wrapper";

// context component
import Context from "../../context/context";

// Redux components
import { connect } from "react-redux";

class ShowVideo extends React.Component {
  componentDidMount() {
    document.getElementById("vid").play();
  }

  render() {
    return (
      <Context.Provider>
        <Wrapper>
          <div className="p-4 Video_container">
            <video id="vid" className="videoCard" controls muted>
              <source
                src="/images/banner/Video.mp4"
                type="video/mp4"
              ></source>
            </video>
          </div>

          <style jsx>
            {`
              .Video_container {
                width: auto;
                height: auto;
              }
              .videoCard {
                width: 550px;
                height: 326px;
              }
            `}
          </style>
        </Wrapper>
      </Context.Provider>
    );
  }
}

const mapStateToProps = (state) => {
  return {
    selectedLang: state.selectedLang,
    locale: state.locale,
    menuCategories: state.menuCategories,
  };
};

export default connect(mapStateToProps)(ShowVideo);
