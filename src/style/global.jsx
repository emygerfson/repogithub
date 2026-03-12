import {createGlobalStyle} from 'styled-components'
export default createGlobalStyle`
  *{
    margin:0;
    padding:0;
    box-sizing:border-box;
  }
  html ,body, #root{
    min-height:100%;
  }
  body{
    background:#0d2636;
    font-size:14px;
    -webkit-font-smoothing:antialiased !important;
  }
    body, input, button{    
    font-family: Arial, Helvetica, sans-serif;
    font-size:14px;
    color:#222;
  }
  button{
    cursor:pointer;
  }










`