
// Question 1 part 2:
// Enter an array of numbers and strings. The array will be sorted
//
//----------------------------------------------------------------------------------------------------------------
// Initialisation
//----------------------------------------------------------------------------------------------------------------
//
const btnSort = document.querySelector('button');
//
getInputs = () => {
    const inputString = document.querySelector('#inp_array').value;
    const inputArray = JSON.parse(inputString);
    const inputNumber = Number(document.querySelector('#inp_number').value);
   	// this will be final output array
    const outputStringArray = [null];

    const filteredArray = inputArray.filter(element => {
    	return element <= inputNumber;
    });

    for(let i = 0; i < filteredArray.length; i++){

        if(filteredArray.includes(inputNumber - filteredArray[i])){
    	   outputStringArray.push(filteredArray[i]);
    	   outputStringArray.push(inputNumber - filteredArray[i]);
           break;
        }
    }

    console.log(outputStringArray[0])
    const outputString = document.querySelector('#out_array');
    if(outputStringArray[0] !== null){
        outputString.textContent = JSON.stringify(outputStringArray);
    }else{
        outputString.textContent = "can't be done with these numbers";
    }
}
//
//----------------------------------------------------------------------------------------------------------------
// Listeners
//----------------------------------------------------------------------------------------------------------------
//
btnSort.addEventListener('click', getInputs);

