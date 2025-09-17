import styled from 'styled-components';

const variants = {
  solid: (theme) => `
    background-color: ${theme.primary};
    color: white;
    &:hover { background-color: #0056b3; }
    &:disabled { background-color: #6c757d; cursor: not-allowed; }
  `,
  outline: (theme) => `
    background-color: transparent;
    color: ${theme.primary};
    border-color: ${theme.primary};
    &:hover { background-color: rgba(0, 123, 255, 0.1); }
    &:disabled { color: #6c757d; border-color: #6c757d; cursor: not-allowed; }
  `,
  ghost: (theme) => `
    background-color: transparent;
    color: ${theme.primary};
    &:hover { background-color: rgba(0, 123, 255, 0.1); }
    &:disabled { color: #6c757d; cursor: not-allowed; }
  `,
};

export const Button = styled.button`
  padding: ${({ theme }) => theme.space.sm} ${({ theme }) => theme.space.md};
  font-size: 1rem;
  border-radius: ${({ theme }) => theme.radius};
  border: 2px solid transparent;
  text-align: center;
  font-weight: bold;
  margin-top: ${({ theme }) => theme.space.md};
  ${({ variant, theme }) => variants[variant](theme)}
`;