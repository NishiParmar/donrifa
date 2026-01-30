import React from "react";
import _JSXStyle from "styled-jsx/style";
import Router from "next/router";

// Content Components
import Context from "../context/context";
import Wrapper from "../hoc/wrapper";

// Imported Components
import WebReview from "./review-post";
import PostReviewMobile from "./review-post-mobile";
import CustomHead from "../components/html/head";

// API Contant
import { MOBILE_SIZE, windowSize } from "../lib/config";
import { getReviewsDataForUser } from "../services/post-review";
import { attachListener, removeListener } from "../lib/eventManagement";
import { SCROLL, RESIZE } from "../listeners/listener";


class PostReview extends React.Component {
  state = {
    windowSize: 1200,
  };

  componentDidMount = () => {
    // attach event listeners
    attachListener(window, RESIZE, this.handleResize);

    // setup current window size on load
    this.setCurrentWindowSize();
  };

  // remove resources in this life cycle
  componentWillUnmount = () => {
    removeListener(window, RESIZE, this.handleResize);
  };

  setCurrentWindowSize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  // update the window size in state
  handleResize = () => {
    this.setState({ windowSize: window.outerWidth });
  };

  render() {
    const { windowSize } = this.state;

    return (
      <Wrapper>
        <Context.Provider value={{ locale: this.props.locale }}>
          <CustomHead />

          {windowSize > MOBILE_SIZE ? (
            <Wrapper>
              <WebReview />
            </Wrapper>
          ) : (
            <Wrapper>
              <PostReviewMobile onClose={this.props.onClose} />
            </Wrapper>
          )}
        </Context.Provider>
      </Wrapper>
    );
  }
}

export default PostReview;
