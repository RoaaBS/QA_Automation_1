/// <reference types="cypress"/>
describe("check demo functionality",()=>{
    it("find selector",()=>{
        cy.visit("https://www.telerik.com/support/demos")
        cy.get(".u-s-mb0") //cy.contains("h1","Demos")
        cy.get(".NavAlt-anchor").eq(3)
        cy.get("[title=Search]").last() //last because first one is for mobile
        cy.get("#mobile")
        // cy.get(".u-dib").eq(1)// or cy.get("[alt=Google-play-icon]")
        cy.get("[alt=Google-play-icon]")
        cy.get(".TK-Footer-List-Social").first().children() //instade of first() eq(0) //or .first() .find("*") .filter("li")
    })
})