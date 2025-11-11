describe('Registro de Cliente', () => {

  beforeEach(() => {
    cy.visit('https://ticketazo.com.ar/auth/registerClient')

  })

  it('Registro de cliente valido con establecimiento propio', () => {
    cy.fixture('register.ok').then((cliente) => {
      cy.completar_datos_cliente(cliente.cliente1.razon_social, cliente.cliente1.cuit, cliente.cliente1.direccion, cliente.cliente1.telefono)
      cy.completar_datos_ubicacion(cliente.cliente1.provincia, cliente.cliente1.localidad)
      cy.completar_email_password(cliente.cliente1.email, cliente.cliente1.pass)
      cy.get('[data-cy="switch-establecimiento"]').click()
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.url().should('eq', 'https://ticketazo.com.ar/auth/login')
    })
  })

  it.only('Registro de cliente valido sin establecimiento propio', () => {
    cy.fixture('register.ok').then((cliente) => {
      cy.completar_datos_cliente(cliente.cliente2.razon_social, cliente.cliente2.cuit, cliente.cliente2.direccion, cliente.cliente2.telefono)
      cy.completar_datos_ubicacion(cliente.cliente2.provincia, cliente.cliente2.localidad)
      cy.completar_email_password(cliente.cliente2.email, cliente.cliente2.pass)
      cy.get('[data-cy="btn-registrarse"]').click().wait(2000)
      cy.url().should('eq', 'https://ticketazo.com.ar/auth/login')
    })
  })
})