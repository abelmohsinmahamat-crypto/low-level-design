
function isPalindrome(word) {
    // 1. Condition d'arrêt
    // Un mot vide ou avec un seul caractère est un palindrome
    if (word.length <= 1) {
        return true;
    }

    // 2. Comparer le premier et le dernier caractère
    if (word[0] !== word[word.length - 1]) {
        return false;
    }

    // 3. Vérifier le reste du mot
    return isPalindrome(word.slice(1, -1));
}

// Tests
console.log(isPalindrome("gag"));     // true
console.log(isPalindrome("kayak"));   // true
console.log(isPalindrome("php"));     // true
console.log(isPalindrome("radar"));   // true
console.log(isPalindrome("bonjour")); // false
