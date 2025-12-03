/* Uppgift 4 */
const checkbox = document.getElementById('divStyle');

const textField = document.getElementsByClassName('textfield');

const button = document.getElementsByName('button');

const emptyDiv = document.querySelector('.emptyDiv');

/* Uppgift 5 */
function handleEvent(e){
    targetElement = e.target;

    console.log('Eventet är triggat av:', targetElement);

    const fieldName = targetElement.name;

    if (fieldName === 'content') {
        emptyDiv.textContent = targetElement.value
    }
}


/* Uppgift 6
Checkbox Färg */
checkbox.addEventListener('change', (e) => {
    let colorValue = '';

    for (let i = 0; i < textField.length; i++) {
        if (textField[i].name === 'color') {
            colorValue = textField[i].value;
        }
    }

    if (colorValue) {
        emptyDiv.style.backgroundColor = colorValue;
    }

})

/* Eventlyssnare för skriver i fält */
for (let i = 0; i < textField.length; i++) {
    textField[i].addEventListener('input', handleEvent);
}

/* Eventlyssnare för ta bort knapp */
button[0].addEventListener('click', () => {
emptyDiv.remove();
})