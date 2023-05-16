import PropTypes from 'prop-types';
import React, { Component } from 'react';
import { connect } from 'react-redux';

class Header extends Component {
  totalExpenses = () => {
    const { expenses } = this.props;

    if (expenses.length === 0) {
      return 0;
    }

    const arrayOfValues = expenses
      .map(({ currency, value, exchangeRates }) => {
        const cambio = exchangeRates[currency].ask;
        return (Number(value) * Number(cambio));
      });

    return arrayOfValues
      .reduce((acc, curr) => Number(acc) + Number(curr))
      .toFixed(2);
  };

  render() {
    const { email } = this.props;
    return (
      <header>
        <p data-testid="email-field">{email}</p>
        <p data-testid="total-field">{this.totalExpenses()}</p>
        <p data-testid="header-currency-field">BRL</p>
      </header>
    );
  }
}

Header.propTypes = {
  email: PropTypes.string.isRequired,
  expenses: PropTypes.arrayOf(
    PropTypes.shape({
      currency: PropTypes.string,
    }),
  ).isRequired,
};

const mapStateToProps = (state) => ({
  email: state.user.email,
  expenses: state.wallet.expenses,
});

export default connect(mapStateToProps)(Header);
