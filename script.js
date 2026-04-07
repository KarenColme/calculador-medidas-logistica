/**
 * Converts inches to centimeters for packaging dimensions.
 * Formula: 1 inch = 2.54 cm
 */
function calculateConversion() {
    // Get the input value from the UI
    const inchesValue = document.getElementById('inchesInput').value;
    
    // Constant for the metric conversion factor
    const CONVERSION_FACTOR = 2.54;
    
    // Perform calculation
    const resultInCm = inchesValue * CONVERSION_FACTOR;
    
    // Display result formatted to 2 decimal places
    const displayElement = document.getElementById('cmResult');
    displayElement.innerText = resultInCm.toFixed(2) + " cm";
}