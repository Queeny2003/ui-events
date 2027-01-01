/* De eerste interactie is al voor jullie uitgewerkt
   Als je op het 2e linkje klikt (Design), springt deze omhoog */
   
// Jumping animation #design

// Stap 1: selecteer het Design linkje, en sla deze op in een variabele
let designLink = document.querySelector('a[href="#design"]')

// Stap 2: voeg de (click) event listener toe aan de link, met een callback functie
// In dit geval wordt de jumpHandler functie aangeroepen, zodra je op het linkje klikt
designLink.addEventListener('click', jumpHandler)

// Deze jumpHandler functie staat klaar voor als we 'm aanroepen; deze wordt dus
// _niet_ meteen bij het laden van de pagina aangeroepen
function jumpHandler() {
  // Stap 3: toggle een class op het element (zodra er dus op een link wordt geklikt)
  designLink.classList.toggle('jump')
}

// Extraatje, waardoor de class weer weggehaald wordt zodra de animatie afgelopen is
// Dit is trouwens geen UIEvent, maar een AnimationEvent
designLink.addEventListener('animationend', jumpHandler)


// Ga zelf verder met de overige elementen, aan de hand van de instructies
// Maak bijvoorbeeld een scale animatie als je op de Frontend link klikt

// Scale animation #frontend

// Stap 1: querySelector
// let scaleLink = document.querySelector('a[href="#"])
let frontendLink = document.querySelector('a[href="#frontend"]')

// Stap 2: addEventListener
// scaleLink.addEventListener...
frontendLink.addEventListener('click', scaleFrontend)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
// scaleLink.classList.toggle...
function scaleFrontend() {
  frontendLink.classList.toggle('scale')
}
frontendLink.addEventListener('animationend', scaleFrontend)

// Translate animation #and 

// Stap 1: querySelector
let andLink = document.querySelector('a[href="#and"]')

// Stap 2: addEventListener
andLink.addEventListener('click', translateAnd)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function translateAnd() {
  andLink.classList.toggle('translate')
}
andLink.addEventListener('animationend', translateAnd)

// Shake animation #development

// Stap 1: querySelector
let developmentLink = document.querySelector('a[href="#development"]')

// Stap 2: addEventListener
developmentLink.addEventListener('dblclick', shakeDevelopment)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function shakeDevelopment() {
  developmentLink.classList.toggle('shake')
}
developmentLink.addEventListener('animationend', shakeDevelopment)

// Color animation #sprint5 

// Stap 1: querySelector
let sprint5Link = document.querySelector('a[href="#sprint-5"]')

// Stap 2: addEventListener
sprint5Link.addEventListener('focus', focusSprint5)
sprint5Link.addEventListener('animationend', removeSprint5)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function focusSprint5() {
  sprint5Link.classList.add ('down')
}

// Remove the class when the animation ends 
function removeSprint5() {
  sprint5Link.classList.remove('down')
}

// Text switch #fix

// Stap 1: querySelector
let fixLink = document.querySelector('a[href="#fix"]')

// Stap 2: addEventListener
fixLink.addEventListener('mouseover', changeFix)
fixLink.addEventListener('mouseout', resetFix)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function changeFix() {
  fixLink.textContent = 'Gefixt!'
  fixLink.classList.add('gefixt')
}

function resetFix() {
  fixLink.textContent = 'Fix'
  fixLink.classList.remove('gefixt')
}

// Rotate animation #The 

// Stap 1: querySelector
let theLink = document.querySelector('a[href="#the"]')

// Stap 2: addEventListener

theLink.addEventListener('mouseout', rotateThe)
theLink.addEventListener('animationend', removeThe)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)

function rotateThe() {
  theLink.classList.add('rotate')
}

// Remove the class when the animation ends 
function removeThe() {
  theLink.classList.remove('rotate')
}

// Flip animation #Flow

// Stap 1: querySelector
let flowLink = document.querySelector('a[href="#flow"]')

// Stap 2: addEventListener
flowLink.addEventListener('mousedown', flipFlow)
flowLink.addEventListener('mouseup', unflipFlow)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function flipFlow() {
  flowLink.classList.add('flip')
}

// Remove the class when the animation ends 
function unflipFlow() {
  flowLink.classList.remove('flip')
}


// Color change keytouch #User 

// Stap 1: querySelector
let userLink = document.querySelector('a[href="#user"]')

// Stap 2: addEventListener
document.addEventListener('keyup', colorUser)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function colorUser(event) {
  if (event.key === 'r') userLink.style.backgroundColor = 'red'
  if (event.key === 'g') userLink.style.backgroundColor = 'green'
  if (event.key === 'b') userLink.style.backgroundColor = 'blue'
}

// Inflate and deflate animation #Interface

// Stap 1: querySelector
let interfaceLink = document.querySelector('a[href="#interface"]')

// Stap 2: addEventListener
document.addEventListener('keydown', inflate)
document.addEventListener('keyup', deflate)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function inflate() {
  interfaceLink.classList.add('balloon')
}
function deflate() {
  interfaceLink.classList.remove('balloon')
}


// Text resize scroll #Events 

// Stap 1: querySelector
const eventsLink = document.querySelector('a[href="#events"]')

// Stap 2: addEventListener
document.addEventListener('wheel', growText)
document.addEventListener('wheel', shrinkText)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function growText(event) {
  if (event.deltaY > 0) {
    eventsLink.classList.add('big-text')
  }
}

function shrinkText(event) {
  if (event.deltaY < 0) {
    eventsLink.classList.remove('big-text')
  }
}

// radial gradient mousemove #Interaction

// Stap 1: querySelector
let interactionLink = document.querySelector('a[href="#interaction"]')

// Stap 2: addEventListener
interactionLink.addEventListener('mousemove', moveGradient)

// Stap 3: (Callback functie met) classList (.toggle(), .add(), etc.)
function moveGradient(event) {
  let x = event.offsetX
  let y = event.offsetY
  interactionLink.style.background =
    `radial-gradient(circle at ${x}px ${y}px, #9d7beb, #050840)`
}

