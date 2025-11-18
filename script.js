// 1 meter = 3.281 feet; 0.3048
// 1 liter = 0.264 gallon;
// 1 kilogram = 2.204 pound;
const meterToFeetConversionRate = 3.281
const feetToMeterConversionRate = 0.3048
const litersToGallonsConversionRate = 0.264
const gallonsToLitersConversionRate = 3.78541
const kilosToPoundsConversionRate = 2.204
const poundsToKilosConversionRate = 0.453592
const inputEl = document.getElementById("input-el")
const convertButton = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
convertButton.addEventListener("click", function(){
    let value = inputEl.value
    if(value < 0){
        value = 0
    }
    length(value)
    volume(value)
    mass(value)
    inputEl.value = ""
})

function length(num) {
    lengthEl.textContent = `${num} meters = ${(num * meterToFeetConversionRate).toFixed(3)} feet | ${num} feet = ${(num * feetToMeterConversionRate).toFixed(3)} meters`
}

function volume(num) {
    volumeEl.textContent = `${num} liters = ${(num * litersToGallonsConversionRate).toFixed(3)} galons | ${num} galons = ${(num * gallonsToLitersConversionRate).toFixed(3)} liters`
}

function mass(num) {
    massEl.textContent = `${num} kilos = ${(num * kilosToPoundsConversionRate).toFixed(3)} pounds | ${num} pounds = ${(num * poundsToKilosConversionRate).toFixed(3)} kilos`
}