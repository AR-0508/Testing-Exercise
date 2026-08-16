function caesarCipher(string, shift){
    const lowerCaseLetters = ["a","b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t", "u", "v", "w", "x", "y", "z"];

    const upperCaseLetters = ["A","B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", "U", "V", "W", "X", "Y", "Z"];

    let newString = "";

    for(let i = 0; i < string.length; i++){
        if( !( (string[i] >= "a" && string[i] <= "z") || (string[i] >= "A" && string[i] <= "Z") ) ){
        newString += string[i];
        continue;
        }   

        let currentLetter = string[i];

        if(currentLetter === currentLetter.toLowerCase()){
        const index = lowerCaseLetters.indexOf(currentLetter);
        newString += lowerCaseLetters[( index + shift) % 26];
        }

        else{
        const index = upperCaseLetters.indexOf(currentLetter);
        newString += upperCaseLetters[ ( index + shift) % 26];
        }
    }

    return newString;
}

export default caesarCipher;