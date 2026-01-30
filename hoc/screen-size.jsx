import withSizes from "react-sizes";

import CustomSnackbars from "../components/snackbar/snackbar";

const WithScreenSize = props => {
  return props.children;
};

const mapSizesToProps = ({ width }) => ({
  isMobile: width < 480
});

export default withSizes(mapSizesToProps)(WithScreenSize);

// const withCustomFeatures = MyComponent => {
//   class HOC extends React.Component {
//     state = {};

//     showSnackbar = (message, type) => {
//       this.setState({
//         message: message,
//         variant: type,
//         showSnackbar: true
//       });
//     };

//     render() {
//       return <MyComponent showSnackbar={this.showSnackbar} />;
//     }
//   }

//   return HOC;
// };

// export default withCustomFeatures(Wrapper);
