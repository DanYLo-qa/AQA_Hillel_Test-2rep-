Cypress.Commands.overwrite('type', (originalFn, element, text, options = {}) => {
  if (options.sensitive) {
    options.log = false;

    Cypress.log({
      $el: element,
      name: 'type',
      message: '*'.repeat(text.length),
    });
  }

  return originalFn(element, text, options);
});

describe('Registration form requirements', () => {

  // Селектори полів і кнопки
  const nameInput = '#signupName';
  const lastNameInput = '#signupLastName';
  const emailInput = '#signupEmail';
  const passwordInput = '#signupPassword';
  const rePasswordInput = '#signupRepeatPassword';
  const registerBtn = '.modal-content button.btn-primary';
  const redColor = 'rgb(220, 53, 69)';

  function loginByUi(email, password) {
    cy.contains('button', 'Sign In').click();

    cy.get('#signinEmail').clear().type(email);
    cy.get('#signinPassword').clear().type(password);

    cy.contains('.modal-content button', 'Login').click();
    cy.url().should('include', '/panel');
  }

  // Допоміжна функція, щоб швидко заповнити форму валідними даними
  function fillValidForm(email) {
    cy.get(nameInput).clear().type('John');
    cy.get(lastNameInput).clear().type('Doe');
    cy.get(emailInput).clear().type(email);
    cy.get(passwordInput).clear().type('Password1');
    cy.get(rePasswordInput).clear().type('Password1');
  }

  beforeEach(() => {
    cy.visit('https://qauto.forstudy.space/',{
          auth:{
                username:"guest",
                password:"welcome2qauto"
            },
      });
    cy.contains('button', 'Sign up').click();
  });

  // --- Заголовок ---
  it('Відображається текст "Registration"', () => {
    cy.contains('Registration').should('be.visible');
  });

  // --- Успішна реєстрація та кнопка Register ---
  it('Кнопка Register вимкнена, коли форма порожня', () => {
    cy.get(registerBtn).should('be.disabled');
  });

  it('Успішна реєстрація з коректними даними', () => {
    const uniqueEmail = `user_${Date.now()}@example.com`;
    fillValidForm(uniqueEmail);

    cy.get(registerBtn).should('not.be.disabled').click();
    cy.url().should('include', '/panel');
  });

it('Створення акаунту і вхід у систему через UI', () => {
    const uniqueEmail = `user_${Date.now()}@example.com`;
    const userPassword = 'Password1';

    // 1. Реєструємо нового користувача
    fillValidForm(uniqueEmail, userPassword);
    cy.get(registerBtn).should('not.be.disabled').click();
    cy.url().should('include', '/panel');

    // 2. Повертаємось на сторінку та логінимось створеним користувачем
    cy.visit('https://qauto.forstudy.space/',{
          auth:{
                username:"guest",
                password:"welcome2qauto"
            },
      });
    

    cy.contains('button, a', 'My profile').click();
    cy.contains('button', 'Logout').should('be.visible');
  });
  
  // --- Field "Name" ---
  it('Name: порожнє поле показує помилку і червону рамку', () => {
    cy.get(nameInput).focus().blur();

    cy.contains('Name required').should('be.visible');
    cy.get(nameInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Name: некоректні символи (не англійські літери)', () => {
    cy.get(nameInput).type('Іван').blur();

    cy.contains('Name is invalid').should('be.visible');
    cy.get(nameInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Name: менше 2 або більше 20 символів', () => {
    cy.get(nameInput).type('A').blur();
    cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
    cy.get(nameInput).should('have.css', 'border-color', redColor);

    cy.get(nameInput).clear().type('A'.repeat(21)).blur();
    cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
    cy.get(registerBtn).should('be.disabled');
  });

  // --- Field "Last name" ---
  it('Last name: порожнє поле показує помилку і червону рамку', () => {
    cy.get(lastNameInput).focus().blur();

    cy.contains('Last name required').should('be.visible');
    cy.get(lastNameInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Last name: некоректні символи', () => {
    cy.get(lastNameInput).type('Петренко123').blur();

    cy.contains('Last name is invalid').should('be.visible');
    cy.get(lastNameInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Last name: неправильна довжина (< 2 або > 20 символів)', () => {
    cy.get(lastNameInput).type('B').blur();
    cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
    cy.get(lastNameInput).should('have.css', 'border-color', redColor);

    cy.get(lastNameInput).clear().type('B'.repeat(21)).blur();
    cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
    cy.get(registerBtn).should('be.disabled');
  });

  // --- Field "Email" ---
  it('Email: порожнє поле показує помилку і червону рамку', () => {
    cy.get(emailInput).focus().blur();

    cy.contains('Email required').should('be.visible');
    cy.get(emailInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Email: некоректний формат email', () => {
    cy.get(emailInput).type('wrong-email').blur();

    cy.contains('Email is incorrect').should('be.visible');
    cy.get(emailInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  // --- Field "Password" ---
  it('Password: порожнє поле показує помилку і червону рамку', () => {
    cy.get(passwordInput).focus().blur();

    cy.contains('Password required').should('be.visible');
    cy.get(passwordInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Password: не відповідає вимогам (довжина, цифра, велика і мала літера)', () => {
    cy.get(passwordInput).type('pass1').blur();

    cy.contains(
      'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
    ).should('be.visible');
    cy.get(passwordInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  // --- Field "Re-enter password" ---
  it('Re-enter password: порожнє поле показує помилку і червону рамку', () => {
    cy.get(rePasswordInput).focus().blur();

    cy.contains('Re-enter password required').should('be.visible');
    cy.get(rePasswordInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });

  it('Re-enter password: паролі не співпадають', () => {
    cy.get(passwordInput).type('Password1');
    cy.get(rePasswordInput).type('Password2').blur();

    cy.contains('Passwords do not match').should('be.visible');
    cy.get(rePasswordInput).should('have.css', 'border-color', redColor);
    cy.get(registerBtn).should('be.disabled');
  });
});