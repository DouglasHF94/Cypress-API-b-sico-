

//cadastro
Cypress.Commands.add('createUserUI', (user) => {

    
    cy.visit('/register');
    
    cy.get('#user').type(user.username);
    cy.get('#email').type(user.email);
    cy.get('#password').type(user.password);

    cy.get('#btnRegister').click();

});


//Login
Cypress.Commands.add('fillLogin', (user) => {
    cy.get('#user').type(user.email);
    cy.get('#password').type(user.password);
});

//login ação
Cypress.Commands.add('submitLogin', () => {
    cy.get('#btnLogin').click();
});
