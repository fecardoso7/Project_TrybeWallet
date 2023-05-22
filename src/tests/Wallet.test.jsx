import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import WalletForm from '../components/WalletForm';
import { renderWithRouterAndRedux } from './helpers/renderWith';
import mockData from './helpers/mockData';

const valueInputTestId = 'value-input';

describe('WalletForm', () => {
  it('should render properly', async () => {
    renderWithRouterAndRedux(<WalletForm />);
    const value = await screen.findByPlaceholderText(/valor/i);
    const description = await screen.findByPlaceholderText(/descrição/i);
    expect(value).toBeInTheDocument();
    expect(description).toBeInTheDocument();
  });

  it('should have the corrects options on select element', () => {
    const currencies = Object.keys(mockData);
    const initialState = { wallet: { currencies } };
    renderWithRouterAndRedux(<WalletForm />, { initialState });
    const select = screen.getByTestId('currency-input');
    expect(select).toBeInTheDocument();
    const options = select.childNodes;
    expect(options).toHaveLength(currencies.length);
    currencies.forEach((currency, index) => {
      expect(options[index].innerHTML).toBe(currency);
    });
  });

  it('should render edit button', () => {
    const currencies = Object.keys(mockData);
    const initialState = { wallet: { editor: true, idToEdit: 1, currencies } };
    renderWithRouterAndRedux(<WalletForm />, { initialState });
    const editBtn = screen.getByText(/editar despesa/i);
    expect(editBtn).toBeInTheDocument();
  });

  test('handleChange', () => {
    renderWithRouterAndRedux(<WalletForm />);
    const input = screen.getByTestId(valueInputTestId);
    expect(input).toBeInTheDocument();
    const value = 10;
    userEvent.type(input, `${value}`);
    expect(input).toHaveValue(value);
  });

  test('clear', () => {
    renderWithRouterAndRedux(<WalletForm />);
    const addButton = screen.getByText('Adicionar despesa');
    expect(addButton).toBeInTheDocument();
    const input = screen.getByTestId(valueInputTestId);
    expect(input).toBeInTheDocument();
    const value = 10;
    userEvent.type(input, `${value}`);
    expect(input).toHaveValue(value);

    userEvent.click(addButton);
    expect(input).toHaveValue(null);
  });

  test('handleEdit', () => {
    const currencies = Object.keys(mockData);
    const initialState = {
      wallet: {
        editor: true,
        idToEdit: 1,
        currencies,
        expenses: [
          {
            id: 0,
            value: '10',
            description: 'teste',
            currency: 'USD',
            method: 'Dinheiro',
            tag: 'Alimentação',
            exchangeRates: mockData,
          },
        ],
      },
    };
    const { store } = renderWithRouterAndRedux(<WalletForm />, {
      initialState,
    });
    console.log(store);
    const editBtn = screen.getByText(/editar despesa/i);
    expect(editBtn).toBeInTheDocument();

    const input = screen.getByTestId(valueInputTestId);
    expect(input).toBeInTheDocument();
    const value = 10;
    userEvent.type(input, `${value}`);
    expect(input).toHaveValue(value);
    userEvent.click(editBtn);
    expect(input).toHaveValue(null);
  });
});
