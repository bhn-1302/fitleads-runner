import { createGlobalStyle } from "styled-components";
import { theme } from "./theme";

export const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    background: ${theme.colors.background};
    color: ${theme.colors.text};

    -webkit-font-smoothing: antialiased;
  }

  button {
    font-family: inherit;
    border: none;
    background: none;
  }

  input {
    font-family: inherit;
  }

  html {
  scroll-behavior: smooth;
}
`;
