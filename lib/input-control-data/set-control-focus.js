export const SetControlFocus = (control) => {
    document.getElementById(control) ? document.getElementById(control).focus() : '';
}