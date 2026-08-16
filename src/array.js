function analyzeArray(arr){
    let sum = 0;
    let min = Number.MAX_VALUE;
    let max = Number.MIN_VALUE;

    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
        if(arr[i] < min)
        min = arr[i];

        if(arr[i] > max)
        max = arr[i];
    }

    return {
        avg : sum / arr.length,
        min : min, 
        max : max, 
        length : arr.length,
    }
}

export default analyzeArray;