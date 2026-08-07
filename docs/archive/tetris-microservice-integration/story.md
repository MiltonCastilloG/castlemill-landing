# Tetris Microservice Integration

## Feature: Tetris microfrontend at the /tetris route

As a visitor to castlemill-landing
I want to open a `/tetris` route and see the Tetris game
So that I can play the Tetris microfrontend without leaving the site

### Background

The Tetris microfrontend/microservice is prepared by the sibling `tetris-clone-frp` project (task `tetris-clone-frp:1`, slug `microfrontend-adaptation`). castlemill-landing consumes it and renders it at `/tetris`.

### Scenario: Visiting /tetris renders the Tetris game

Given the Tetris microservice is available
When a visitor navigates to "/tetris"
Then the page renders the Tetris game from the microservice
And the visitor can interact with the game on the page

### Scenario: "Play Tetris" navigation links to the /tetris route

Given a visitor is on any page of castlemill-landing
When the visitor selects the "Play Tetris" navigation item
Then they are taken to the "/tetris" route
And the Tetris game is rendered there
