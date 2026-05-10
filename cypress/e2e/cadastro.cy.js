/// <reference types="cypress" />

import { createUser } from '../support/factory/fake_cadastro';


describe('Creat user', () => {


    it ('cadastro',()=> {

       const user = createUser()

        //Cadastrando o usuario
         cy.createUserUI(user);

         
         cy.get('#swal2-title')
            .should('have.text', 'Cadastro realizado!')

    });

})






