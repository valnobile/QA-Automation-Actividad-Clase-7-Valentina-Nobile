describe('Registro de Cliente', () => {

  beforeEach(() => {
    cy.visit('/auth/registerClient')

  })

  it.skip('Registro de cliente valido con establecimiento propio', () => {
    cy.fixture('register.ok').then((cliente) => {
      cy.completar_datos_cliente(cliente.cli1.razon_social, cliente.cli1.cuit, cliente.cli1.direccion, cliente.cli1.telefono)
      cy.completar_datos_ubicacion(cliente.cli1.provincia, cliente.cli1.localidad)
      cy.completar_email_password(cliente.cli1.email, cliente.cli1.repetiremail, cliente.cli1.pass, cliente.cli1.repetirpass) 
    })
    cy.get('[data-cy="switch-establecimiento"]').click()
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
    cy.url().should('eq', 'https://ticketazo.com.ar/auth/login')
  })

  it.skip('Registro de cliente valido sin establecimiento propio', () => {
    cy.fixture('register.ok').then((cliente) => {
      cy.completar_datos_cliente(cliente.cli2.razon_social, cliente.cli2.cuit, cliente.cli2.direccion, cliente.cli2.telefono)
      cy.completar_datos_ubicacion(cliente.cli2.provincia, cliente.cli2.localidad)
      cy.completar_email_password(cliente.cli2.email, cliente.cli2.repetiremail, cliente.cli2.pass, cliente.cli2.repetirpass) 
    })
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
    cy.url().should('include', '/auth/login')
  })

  it('Registro de cliente con mail ya registrado', () => {
    cy.fixture('register.bad').then((clienteinc) => {
      cy.completar_datos_cliente(clienteinc.cli1.razon_social, clienteinc.cli1.cuit, clienteinc.cli1.direccion, clienteinc.cli1.telefono)
      cy.completar_datos_ubicacion(clienteinc.cli1.provincia, clienteinc.cli1.localidad)
      cy.completar_email_password(clienteinc.cli1.email, clienteinc.cli1.repetiremail, clienteinc.cli1.pass, clienteinc.cli1.repetirpass)
    })
     cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
     cy.get('[data-cy="error-message"]').should('contain', 'El usuario con este correo electrónico ya existe')
     cy.url().should('eq', 'https://ticketazo.com.ar/auth/registerClient') //valida que no redirija a ninguna otra pantalla
    })

  it('Registro de cliente con contraseña que no cumple requisitos ', () => {
    cy.fixture('register.bad').then((clienteinc) => {
      cy.completar_datos_cliente(clienteinc.cli2.razon_social, clienteinc.cli2.cuit, clienteinc.cli2.direccion, clienteinc.cli2.telefono)
      cy.completar_datos_ubicacion(clienteinc.cli2.provincia, clienteinc.cli2.localidad)
      cy.completar_email_password(clienteinc.cli2.email, clienteinc.cli2.repetiremail, clienteinc.cli2.pass, clienteinc.cli2.repetirpass)
    })
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.get('[data-cy="error-message"]').should('contain', 'La contraseña debe tener al menos 8 caracteres, incluyendo mayúsculas, minúsculas, números y símbolos.')
      cy.url().should('eq', 'https://ticketazo.com.ar/auth/registerClient')
    })

  it('Registro sin completar ningún dato ', () => {
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.get('[data-slot="error-message"]')
        .should('have.length','10')
        .and('contain','Completa este campo')
      cy.url().should('eq', 'https://ticketazo.com.ar/auth/registerClient')
    })

  it('Registro dejando sin completar algun dato', () => {
    cy.fixture('register.bad').then((clienteinc) => {
      cy.completar_datos_cliente(clienteinc.cli2.razon_social, clienteinc.cli2.cuit, clienteinc.cli2.direccion, clienteinc.cli2.telefono)
      //no se completan datos de ubicación
      cy.completar_email_password(clienteinc.cli2.email, clienteinc.cli2.repetiremail, clienteinc.cli2.pass, clienteinc.cli2.repetirpass)
    })
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
    cy.get('[data-slot="error-message"]')
      .should('have.length','2')
      .and('contain','Completa este campo')
    cy.url().should('eq', 'https://ticketazo.com.ar/auth/registerClient')
  })

  it('Registro con mails que no coinciden', () => {
    cy.fixture('register.bad').then((clienteinc) => {
      cy.completar_datos_cliente(clienteinc.cli3.razon_social, clienteinc.cli3.cuit, clienteinc.cli3.direccion, clienteinc.cli3.telefono)
      cy.completar_datos_ubicacion(clienteinc.cli3.provincia, clienteinc.cli3.localidad)
      cy.completar_email_password(clienteinc.cli3.email, clienteinc.cli3.repetiremail, clienteinc.cli3.pass, clienteinc.cli3.repetirpass)
    })
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
    cy.get('[data-cy="error-message"]').should('contain', 'Los correos electrónicos no coinciden')
    cy.url().should('eq', 'https://ticketazo.com.ar/auth/registerClient')
  })

  it('Registro con passwords que no coinciden', () => {
    cy.fixture('register.bad').then((clienteinc) => {
      cy.completar_datos_cliente(clienteinc.cli4.razon_social, clienteinc.cli4.cuit, clienteinc.cli4.direccion, clienteinc.cli4.telefono)
      cy.completar_datos_ubicacion(clienteinc.cli4.provincia, clienteinc.cli4.localidad)
      cy.completar_email_password(clienteinc.cli4.email, clienteinc.cli4.repetiremail, clienteinc.cli4.pass, clienteinc.cli4.repetirpass)
    })
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
    cy.get('[data-cy="error-message"]').should('contain', 'Las contraseñas no coinciden')
    cy.url().should('eq', 'https://ticketazo.com.ar/auth/registerClient')
  })

  it('Registro con telefono de formato incorrecto', () => {
    cy.fixture('register.bad').then((clienteinc) => {
      cy.completar_datos_cliente(clienteinc.cli5.razon_social, clienteinc.cli5.cuit, clienteinc.cli5.direccion, clienteinc.cli5.telefono)
      cy.completar_datos_ubicacion(clienteinc.cli5.provincia, clienteinc.cli5.localidad)
      cy.completar_email_password(clienteinc.cli5.email, clienteinc.cli5.repetiremail, clienteinc.cli5.pass, clienteinc.cli5.repetirpass)
    })
    cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
    cy.get('[data-slot="error-message"]').should('contain','Utiliza un formato que coincida con el solicitado')
    cy.url().should('include', '/auth/registerClient')
  })
})