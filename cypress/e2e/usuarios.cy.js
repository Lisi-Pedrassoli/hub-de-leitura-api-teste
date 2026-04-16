///<reference types="cypress"/>

let token

before(() => {
    cy.geraToken('admin@biblioteca.com', 'admin123').then(tkn => {
        token = tkn
    })
});

describe('GET - Teste de API - Gestão de Usuários', () => {

    it('Deve listar usuários com sucesso', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.users).to.be.an('array')
        })
    });

    it('Deve validar propriedades de um usuário', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.users[0]).to.have.property('id')
            expect(response.body.users[0]).to.have.property('name')
            expect(response.body.users[0]).to.have.property('email')
        })
    });

    it('Deve listar usuário com sucesso buscando por ID', () => {
        cy.api({
            method: 'GET',
            url: 'users/2',
            headers: { 'Authorization': token }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body).to.have.property('id')
            expect(response.body).to.have.property('name')
            expect(response.body).to.have.property('email')
        })
    });

    it('Deve listar usuário com sucesso usando parametros', () => {
        cy.api({
            method: 'GET',
            url: 'users',
            headers: { 'Authorization': token },
            qs: {
                page: 1,
                limit: 20,
                seartch: 'Usuário'
            }
        }).should(response => {
            expect(response.status).to.equal(200)
        })
    });
});

describe('POST - Teste de API - Gestão de Usuários', () => {
    it('Deve cadastrar um usuario com sucesso', () => {
        let email = `mariaed${Date.now()}@email.com`
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "Maria Santos",
                "email": email,
                "password": "senha123"
            }
        }).should(response => {
            expect(response.status).to.equal(201)
            expect(response.body.message).to.equal('Usuário criado com sucesso.')
        })
    });
    it('Deve validar um usuário cadastrado com email inválido', () => {
        cy.api({
            method: 'POST',
            url: 'users',
            body: {
                "name": "Maria Santos",
                "email": "mariaedsda@email.com",
                "password": "senha123"
            },
            failOnStatusCode: false
        }).should(response => {
            expect(response.status).to.equal(400)
            expect(response.body.message).to.equal('Formato de email inválido.')
        })
    });
});

describe('PUT - Teste de API - Gestão de Usuários', () => {
    it('Deve atualizar um usuario com sucesso', () => {
        cy.api({
            method: 'PUT',
            url: 'users/11',
            headers: { 'Authorization': token },
            body: {
                name: "Maria Santos aaaaaaa",
                email: "emailaaaaaa@email.com",
                password: "senha123"
            }
        }).should(response => {
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário atualizado com sucesso.')
        })
    });
    it('Deve atualizar um usuario com sucesso - De forma dinacamica', () => {
        let email = `mariaed${Date.now()}@email.com`
        cy.cadastrarUsuario('Elsiaine Moreira', email, 'Senha123').then(userId => {
            cy.api({
                method: 'PUT',
                url: 'users/' + userId,
                headers: { 'Authorization': token },
                body: {
                    name: "Maria Santos aaaaaaa",
                    email: email,
                    password: "senha123"
                }
            }).should(response => {
                expect(response.status).to.equal(200)
                expect(response.body.message).to.equal('Usuário atualizado com sucesso.')
            })
        })
    });
});

describe('DELETE - Teste de API - Gest~ao de Usuarios', () => {
    it.skip('Deve escluir um usuario com sucesso', () => {
        cy.api({
            method: 'DELETE',
            url: 'users/23',
            headers: {'Authorization': token}
        }).should(response =>{
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário removido com sucesso.')
        })
    });
    it('Deve escluir um usuario com sucesso - De forma dinamica', () => {
        cy.cadastrarUsuario('Elisiane para deletar', 'emailtestando@email.com', 'senha123').then(userId =>{
             cy.api({
            method: 'DELETE',
            url: `users/${userId}`,
            headers: {'Authorization': token}
        }).should(response =>{
            expect(response.status).to.equal(200)
            expect(response.body.message).to.equal('Usuário removido com sucesso.')
        })
        }
        )
    });
});
