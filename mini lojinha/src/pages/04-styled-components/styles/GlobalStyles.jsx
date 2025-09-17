import { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  body {
    margin: 0;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
    background-color: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.text};
    transition: background-color ${({ theme }) => theme.transition}, color ${({ theme }) => theme.transition};
  }
  
  * {
    box-sizing: border-box;
  }
  
  button, a {
    cursor: pointer;
    transition: transform ${({ theme }) => theme.transition}, opacity ${({ theme }) => theme.transition}, box-shadow ${({ theme }) => theme.transition};
  }

  button:focus-visible, a:focus-visible {
    outline: 2px solid ${({ theme }) => theme.primary};
    outline-offset: 2px;
  }
`;