function capitalizeFirstLetter(s){
    let newString = [...s].map((char, index) => {
        if(index === 0)
        return char.toUpperCase();

        return char;
    });

    return newString.join("");
}

export default capitalizeFirstLetter;