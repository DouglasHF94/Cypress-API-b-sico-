/// <reference types="cypress" />

import { createUser } from '../support/factory/fake_cadastro';

describe('Login', () => {

    it('deve cadastrar e logar com sucesso', () => {
        const user = createUser();

        // Cadastro e login
        cy.request('POST', '/api/users', user);

        cy.visit('/login');
        cy.fillLogin(user);
        cy.submitLogin();

        cy.get('#swal2-title')
         .should('be.visible')
         .and('have.text', 'Login realizado');
    });


    //Senha invalida
    it('não deve logar com senha inválida', () => {
        const user = createUser({ password: '.' });

        cy.visit('/login');

        cy.fillLogin(user);
        cy.submitLogin();

        cy.contains('Senha inválida.');
    
    });

        //Excluir todos itens do carrinho
    it('Excluir todos itens do carrinho', () => {
         const user = createUser();

        cy.request('POST', '/api/users', user);

        cy.visit('/login');
        cy.fillLogin(user);
        cy.submitLogin();

       
       cy.get('.swal2-confirm').click()

       cy.get(':nth-child(3) > .offcanvas-toggle > .fa').click()

       cy.get('.offcanvas-cart-action-button > :nth-child(1) > .theme-btn-one').click()

       cy.get(':nth-child(1) > .product_remove > .fa').click()
        

       cy.get(':nth-child(1) > .product_name > a').should('not.have.text','Fit-Flare Dress')

    
    });

});





