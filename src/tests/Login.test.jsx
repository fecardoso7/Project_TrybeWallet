import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithRouterAndRedux } from './helpers/renderWith';
import App from '../App';

const emailTestId = 'email-input';
const passwordTestId = 'password-input';

describe('Test for login page', () => {
  it('Tests validation of email and password input fields when correct', () => {
    renderWithRouterAndRedux(<App />);
    const emailTeste = 'teste@teste.com';
    const senhaTeste = '123456';
    const emailInput = screen.getByTestId(emailTestId);
    const passwordInput = screen.getByTestId(passwordTestId);
    const btnEnviar = screen.getByRole('button', { name: /entrar/i });

    userEvent.type(emailInput, emailTeste);
    userEvent.type(passwordInput, senhaTeste);
    expect(btnEnviar).toBeEnabled();
  });

  it('Tests validation of email and password input fields when correct', () => {
    renderWithRouterAndRedux(<App />);
    const wrongEmail = 'emailInvalido';
    const wrongPass = '2154';
    const inputEmail = screen.getByTestId(emailTestId);
    const inputPassword = screen.getByTestId(passwordTestId);
    const sendBtn = screen.getByRole('button', { name: /entrar/i });

    userEvent.type(inputEmail, wrongEmail);
    userEvent.type(inputPassword, wrongPass);
    expect(sendBtn).toBeDisabled();
  });

  it('Checks the behavior of the Enter button', () => {
    const { history } = renderWithRouterAndRedux(<App />);
    const emailTest = 'teste@gmail.com';
    const passTest = '123456';
    const emailInput = screen.getByTestId(emailTestId);
    const passwordInput = screen.getByTestId(passwordTestId);
    const btnEnviar = screen.getByRole('button', { name: /entrar/i });

    userEvent.type(emailInput, emailTest);
    userEvent.type(passwordInput, passTest);
    expect(btnEnviar).toBeEnabled();

    userEvent.click(btnEnviar);

    const { pathname } = history.location;
    expect(pathname).toBe('/carteira');
    expect(screen.getByText(/teste@gmail\.com/i)).toBeInTheDocument();
  });
});
