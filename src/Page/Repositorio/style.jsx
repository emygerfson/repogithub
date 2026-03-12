import styled from "styled-components";
import { Link } from "react-router-dom";

export const Container = styled.div`
  max-width: 700px;
  margin: 80px auto;
  background: #fff;
  border-radius: 4px;
  padding: 30px;
  box-shadow: 0 0 20px rgba(0, 0, 0, 0.2);

  display: flex;
  flex-direction: column;

  
`;

export const Owner = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;

  img {
    width: 120px;
    border-radius: 50%;
    margin-top: 20px;
  }

  h1 {
    font-size: 24px;
    margin-top: 10px;
  }

  p {
    margin-top: 5px;
    font-size: 14px;
    color: #666;
    line-height: 1.4;
    text-align: center;
  }
`;

export const ButtonBack = styled(Link)`
  border: 0;
  outline: 0;
  background: transparent;
  cursor: pointer;
  text-decoration: none;
  display: inline-flex;
  align-items: center;

  &:hover {
    opacity: 0.7;
  }
`;

export const IssueList = styled.ul`
  padding-top: 30px;
  margin-top: 30px;
  border-top: 1px solid #eee;
  list-style: none;

  li {
    display: flex;
    padding: 15px 10px;
    border: 1px solid #eee;
    border-radius: 4px;

    & + li {
      margin-top: 10px;
    }

    img {
      width: 36px;
      height: 36px;
      border-radius: 50%;
      border: 2px solid #eee;
    }

    div {
      flex: 1;
      margin-left: 15px;
      p{
        margin-top: 10px;
        font-size: 12px;
        color: #000;
      }
    }

    strong {
      font-size: 16px;

      a {
        text-decoration: none;
        color: #333;

        &:hover {
          color: #7159c1;
        }
      }
      span{
        background: #000;
        color: #fff;
        border-radius: 2px;
        font-size: 12px;
        font-weight: 600;
        height: 20px;
        padding: 3px 4px;
        margin-left: 10px;
      }
    }
  }
  
`;
export const PageNext = styled.button`
  display : flex;
  align-items: center;
  justify-content: space-between; 
  border: 0;
  background: transparent;
  /* cursor: pointer;
  border: 0;
  border-radius: 4px;
  padding: 15px 20px;
  margin-top: 30px;
  color: #fff;
  font-weight: bold;
  font-size: 16px; */
  button{
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #7159c1;
      cursor: pointer;
      border: 0;
      border-radius: 4px;
      padding: 15px 20px;
      margin-top: 30px;
      color: #fff;
      font-weight: bold;
      font-size: 16px;
      &:disabled{
        cursor: not-allowed;
        opacity: 0.6;
      }
  }
`;
export const FilterList = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 0;
  background: transparent;
  margin-top: 30px;
  button{
      display: flex;
      align-items: center;
      justify-content: space-between;
      background: #7159c1;
      cursor: pointer;
      border: 0;
      border-radius: 4px;
      padding: 5px 10px;
      margin-top: 30px;
      color: #fff;
      font-weight: bold;
      font-size: 16px;
      &:disabled{
        cursor: not-allowed;
        opacity: 0.6;
      }
      &:nth-child(${props => props.active + 1}) {
          background-color: green;
          color: #fff;
      }
  }
  
  

`
