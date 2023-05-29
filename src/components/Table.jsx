import React, { Component } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { removeExpense } from '../redux/actions';

class Table extends Component {
  deleteExpense = (id) => {
    const { dispatch } = this.props;
    dispatch(removeExpense(id));
  };

  render() {
    const { expenses } = this.props;
    return (
      <div>
        <table>
          <tr>
            <th> Descrição </th>
            <th> Tag </th>
            <th> Método de pagamento </th>
            <th> Valor </th>
            <th> Moeda </th>
            <th> Câmbio utilizado </th>
            <th> Valor convertido </th>
            <th> Moeda de conversão </th>
            <th> Editar/Excluir </th>
          </tr>
        </table>
        <tbody>
          { expenses.map((
            {
              method,
              id,
              value,
              tag,
              description,
              currency,
              exchangeRates,
            },
          ) => (
            <tr key={ id }>
              <td>{ tag }</td>
              <td>{ description }</td>
              <td>{ method }</td>
              <td>{ exchangeRates[currency].name }</td>
              <td>{ Number(value).toFixed(2) }</td>
              <td>{ Number(exchangeRates[currency].ask).toFixed(2) }</td>
              <td>
                { (Number(value) * Number(exchangeRates[currency].ask)).toFixed(2) }
              </td>
              <td>Real</td>
              <td>

                <button
                  type="button"
                  data-testid="delete-btn"
                  onClick={ () => this.deleteExpense(id) }
                >
                  Excluir
                </button>

              </td>
            </tr>
          ))}
        </tbody>
      </div>
    );
  }
}

Table.propTypes = {
  dispatch: PropTypes.func.isRequired,
  expenses: PropTypes.arrayOf(PropTypes.shape({
    currency: PropTypes.string,
  })).isRequired,
};

const mapStateToProps = (state) => ({
  expenses: state.wallet.expenses,
});

export default connect(mapStateToProps)(Table);
