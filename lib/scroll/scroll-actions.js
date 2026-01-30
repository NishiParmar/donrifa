export const detectBottomTouch = (bottomDifferenceInPixel = 0) => {
  // returns true or false, based on scroll position, pass bottom pixel difference as argument if required
  return (
    window.innerHeight + window.scrollY >=
    document.body.offsetHeight - bottomDifferenceInPixel
  );
};

export const detectElementBottomTouch = (elem, bottomGap = 0) => {
  // returns true or false, based on scroll position, pass bottom pixel difference as argument if required
 
  return elem && elem.clientHeight - bottomGap < window.scrollY;
};
