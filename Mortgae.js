//STORE THE BASIC VARIABLES=======================================================================================
const clearButton = document.querySelector('.clear-button');
const amount = document.querySelector('#amount');
const years = document.querySelector('#years');
const rate = document.querySelector('#rate');
const repayment = document.querySelector('#repayment-radio');
const interest = document.querySelector('#interest-radio');
const repaymentRadio = document.querySelector('.repayment');
const interestRadio = document.querySelector('.interest');
const calculateButton = document.querySelector('.calculate-button');
const rightSection = document.querySelector('.right');

//MAKE THE CLEAR BUTTON INTERACTIVE==============================================================================
clearButton.addEventListener('click', () => {
  amount.value = '';
  years.value = '';
  rate.value = '';
  repaymentRadio.checked = false;
  interestRadio.checked = false;
  repayment.classList.remove('active');
  interest.classList.remove('active');
});

//MAKE THE RADIO BUTTONS CHANGE BACKGROUND COLOR=====================================================================
repaymentRadio.addEventListener('change', () => {
  if (repaymentRadio.checked = true) {
    repayment.classList.add('active');
    interest.classList.remove('active');
  } else if (repaymentRadio.checked = false) {
    repayment.classList.remove('active');
    interest.classList.add('active');
  }
});

interestRadio.addEventListener('change', () => {
  if (interestRadio.checked = true) {
    repayment.classList.remove('active');
    interest.classList.add('active');
  } else if (interestRadio.checked = false) {
    repayment.classList.add('active');
    interest.classList.remove('active');
  }
});

//MAKE THE CALCULATE BUTTON INTERACTIVE===============================================================================
calculateButton.addEventListener('click', () => {
  if (amount.value && years.value && rate.value && (interestRadio.checked || repaymentRadio.checked)) {
    const amountValue = Number(amount.value);
    const yearValue = Number(years.value);
    const rateValue = Number((rate.value) / 100);

    const totalInterest = amountValue * rateValue * yearValue;
    const monthlyInterst = totalInterest / (yearValue * 12);
    const totalAmount = totalInterest + amountValue;
    const monthlyAmount = totalAmount / (yearValue * 12);

    if (repaymentRadio.checked) {
      rightSection.innerHTML = `
        <h2 class="right-h2">Your results</h2>
        <p class="right-p">
          Your results are shown below based on the information you provided.
          To adjust the results, edit the form and click "calculate repayments" again.
        </p>
        <div class="right-div">
          <p class="right-p">Your monthly repayments</p>
          <p class="right-monthly">$${monthlyAmount.toFixed(2)}</p>
          <hr>
          <p class="right-p">Total you'll pay over the term</p>
          <p class="right-total">$${totalAmount.toFixed(2)}</p>
        </div>
      `;
    } else if (interestRadio.checked) {
      rightSection.innerHTML = `
        <h2 class="right-h2">Your results</h2>
        <p class="right-p">
          Your results are shown below based on the information you provided.
          To adjust the results, edit the form and click "calculate repayments" again.
        </p>
        <div class="right-div">
          <p class="right-p">Your monthly interest</p>
          <p class="right-monthly">$${monthlyInterst.toFixed(2)}</p>
          <hr>
          <p class="right-p">Total interest you'll pay over the term</p>
          <p class="right-total">$${totalInterest.toFixed(2)}</p>
        </div>
      `;
    }
  } else {
    alert("You haven't filled the form properly❌ Please ensure you fill everything and click the calculate button ✔")
  }
});