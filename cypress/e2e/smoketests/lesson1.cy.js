/// <reference types="cypress"/>
describe("check login functionality",()=>{
    it("validate that the user can login successfully using valid email and valid password",()=>{
        cy.visit("/")
        cy.get("#user-name").type("standard_user")
        cy.get("#password").type("secret_sauce")
        cy.contains("Login").click()
        // cy.get("[name=login-button]").click()
        cy.contains("div","Sauce Labs Backpack")
        cy.get("#react-burger-menu-btn").click() // menu button (like on it)
        cy.get(".menu-item").first() //select first item in list 
        cy.get(".menu-item").last()
        cy.get(".menu-item").eq(2)
        cy.get(".menu-item").eq(2).next() // select next 1 of eq(2)
        cy.get(".menu-item").eq(2).prev() //select previous of eq(2)
        cy.get("a").filter(".menu-item") //return all .menu-item
        cy.get("a").not(".menu-item") //return all a except .menu-item
        cy.get(".pricebar").first().find("button").click()
        cy.get(".inventory_item_price").first().parents(".inventory_item")
        cy.get(".inventory_item").first().children()
    })
    it("validate that the user cannot login successfully using valid email and invalid password",()=>{
        cy.visit("/")
    })
 })