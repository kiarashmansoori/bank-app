'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Kiarash Mansoori',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2025-10-18T21:31:17.178Z',
    '2025-11-23T07:42:02.383Z',
    '2025-11-28T09:15:04.904Z',
    '2025-11-01T10:17:24.185Z',
    '2025-12-08T14:11:59.604Z',
    '2025-12-17T17:01:17.194Z',
    '2025-12-21T23:36:17.929Z',
    '2025-12-22T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'fa-ir', // de-DE
};

const account2 = {
  owner: 'Ilia Heydri',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2025-10-01T13:15:33.035Z',
    '2025-10-30T09:48:16.867Z',
    '2025-11-25T06:04:23.907Z',
    '2025-11-25T14:18:46.235Z',
    '2025-12-05T16:33:06.386Z',
    '2025-12-18T14:43:26.374Z',
    '2025-12-21T18:49:59.371Z',
    '2025-12-22T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const account3 = {
  owner: 'amir ahmadi',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  movementsDates: [
    '2025-10-01T13:15:33.035Z',
    '2025-10-30T09:48:16.867Z',
    '2025-11-25T06:04:23.907Z',
    '2025-11-25T14:18:46.235Z',
    '2025-12-05T16:33:06.386Z',
    '2025-12-18T14:43:26.374Z',
    '2025-12-21T18:49:59.371Z',
    '2025-12-22T12:01:20.894Z',
  ],
  locale: 'en-US',
};

const account4 = {
  owner: 'Hosein Abdi',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  movementsDates: [
    '2025-10-01T13:15:33.035Z',
    '2025-10-30T09:48:16.867Z',
    '2025-11-25T06:04:23.907Z',
    '2025-11-25T14:18:46.235Z',
    '2025-12-05T16:33:06.386Z',
    '2025-12-18T14:43:26.374Z',
    '2025-12-21T18:49:59.371Z',
    '2025-12-22T12:01:20.894Z',
  ],
  locale: 'en-US',
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

////////////////// skht userName ////////////
function creatUsername(accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(m => m[0])
      .join('');
  });
}
creatUsername(accounts);
//////////update ui/////////
const updateUi = function (acc) {
  displayMovements(acc);
  payment(acc);
  displaySummery(acc);
};
///////////////////////LOGIUT///////////////////////
let time = 100;
const startLogout = setInterval(function () {
  labelTimer.textContent = time;

  time--;
}, 1000);
////////////////////// LOGIN ///////////////////////
let currentAccount;
btnLogin.addEventListener('click', function (e) {
  e.preventDefault();

  ////////////vorod/////////
  currentAccount = accounts.find(m => m.username === inputLoginUsername.value);

  if (currentAccount.pin === Number(inputLoginPin.value)) {
    // welcome message
    labelWelcome.textContent = `welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    // show ui
    containerApp.style.opacity = 100;
    // clear ipnut value
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();
    // moshkhst ui
    updateUi(currentAccount);
  }
  ////////////update date///////
  const now = new Date();
  const local = navigator.language;
  console.log(local);
  const self = {
    hour: 'numeric',
    minute: 'numeric',
    day: 'numeric',
    month: 'numeric',
    year: 'numeric',
    weekday: 'long',
  };
  labelDate.textContent = Intl.DateTimeFormat(
    currentAccount.locale,
    self
  ).format(now);
  //auto logout
  startLogout();
});

//////////////dates/////////////
const formatDate = function (date) {
  const passDate = (date1, date2) =>
    Math.round(Math.abs((date1 - date2) / (1000 * 60 * 60 * 24)));
  const printDay = passDate(new Date(), date);
  if (printDay === 0) return ' today';
  if (printDay === 1) return ' yesterday';
  if (printDay <= 7) return `${printDay} days ago`;
  else {
    const year = date.getFullYear();
    const month = `${date.getMonth() + 1}`.padStart(2, 0);
    const day = `${date.getDate()}`.padStart(2, 0);
    return `${year}/ ${month}/${day}`;
  }
};
///////////////// list payments ////////////////
function displayMovements(acc, sort = false) {
  containerMovements.innerHTML = '';

  const sorts = sort
    ? acc.movements.slice().sort((a, b) => a - b)
    : acc.movements;
  sorts.forEach(function (m, i) {
    const pay = m > 0 ? 'deposit' : 'withdrawal';
    const date = new Date(acc.movementsDates[i]);
    const displayDate = formatDate(date);

    const formatMov = new Intl.NumberFormat(acc.locale, {
      style: 'currency',
      currency: acc.currency,
    }).format(m);
    const html = `<div class="movements__row">
          <div class="movements__type movements__type--${pay}">${
      i + 1
    } ${pay}</div>
            <div class="movements__date">${displayDate}</div>
          <div class="movements__value">${formatMov}€</div>
        </div>`;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
}
let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorted);
  sorted = !sorted;
});

////////////////////// jam peyments ////////////////
function payment(acc) {
  acc.payment = acc.movements.reduce((acc, m) => acc + m, 0);

  labelBalance.textContent = `${acc.payment.toFixed(2)} €`;
}

//////////////// paaeen varizi brdshti ///////////////
function displaySummery(accs) {
  const deposit = accs.movements.filter(m => m > 0).reduce((acc, m) => acc + m);

  labelSumIn.textContent = `${deposit.toFixed(2)}€`;

  const withdrawal = Math.abs(
    accs.movements.filter(m => m < 0).reduce((acc, m) => acc + m)
  );

  labelSumOut.textContent = `${withdrawal.toFixed(2)}€`;

  const Interest = accs.movements
    .filter(m => m > 0)
    .map(m => (m * accs.interestRate) / 100)
    .reduce((acc, m) => acc + m);

  labelSumInterest.textContent = `${Interest.toFixed(2)}€`;
}

//////////////////// money transfer////////////////
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = Number(inputTransferAmount.value);
  const receiver = accounts.find(acc => acc.username === inputTransferTo.value);
  if (
    amount > 0 &&
    receiver &&
    currentAccount.payment >= amount &&
    receiver?.username !== currentAccount.username
  ) {
    currentAccount.movements.push(-amount);
    receiver.movements.push(amount);
    ///////New date
    currentAccount.movementsDates.push(new Date().toISOString());
    receiver.movementsDates.push(new Date().toISOString());
    /////update ui
    updateUi(currentAccount);
  }
  inputTransferAmount.value = inputTransferTo.value = '';
});
//////////////////////vam/////////////////
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Math.floor(inputLoanAmount.value);
  if (amount > 0 && currentAccount.movements.some(m => m >= amount * 0.1)) {
    setTimeout(function () {
      currentAccount.movements.push(amount);
      currentAccount.movementsDates.push(new Date().toISOString());
      updateUi(currentAccount);
    }, 2500);
  }
});

//////////////////////remove account/////////////////

btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  const confirmUser = inputCloseUsername.value;
  const confirmPin = inputClosePin.value;

  if (
    currentAccount.username === confirmUser &&
    currentAccount.pin === Number(confirmPin)
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );

    accounts.splice(index, 1);

    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES


