import { get } from "../lib/request";

//  This API is return a public token and private token for ATH Movile
  export const ATHMovileToken = () => {
    return get(`/athmovil/config`);
  };
  