import styled, { keyframes, css } from "styled-components";


export const Conteiner = styled.div`
  max-width: 700px;
  background: #fff;
  border-radius: 4px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
  padding: 30px;
  margin: 80px auto;
  h1 {
    display: flex;
    align-items: center;
    font-size: 20px;
    color: #444;
    font-weight: bold;
    svg {
      margin-right: 10px;
    }
  }
`;
export const Form = styled.form`
  margin-top: 30px;
  display: flex;
  input {
    flex: 1;
    border: 1px solid ${props => (props.error ? '#ff0000' : '#fff')};
    padding: 10px 15px;
    border-radius: 4px;
    font-size: 16px;
  }`;


const animate = keyframes`
  from{
  transform: rotate(0deg);
}

to{
  transform: rotate(360deg);
}
`;
export const Button = styled.button.attrs(props=>({
  type: 'submit',
  disabled: props.loading
})) `
  background: #0d2636;
  border: 0;
  border-radius: 4px;
  padding: 10px 15px;
  color: #fff;
  margin-left: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  &:hover {
    background: #0c212f;
  }

  &[disabled]{
    cursor: not-allowed;
    opacity: 0.6;
  }

  ${props => props.loading && css`
    svg{
      animation: ${animate} 2s linear infinite;
    }
  `}
`;

export const List = styled.ul`
  list-style: none;
  margin-top: 30px;
  li {
    padding: 15px 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    & + li {
      border-top: 1px solid #eee;
    }
    a {
      color: #0d2636;
      text-decoration: none;
    }
  }
`;

export const ButtonDelete = styled.button`
  background: transparent;
  border: 0;
  cursor: pointer;
`;