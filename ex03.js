// ex03.js

function max2(a, b) {
    if (a == b) {
        return a, b
    }
	if (a > b) {
        return a
    } else {
        return b
    }
}

console.log(max2(1, 3)); // Résultat attendu: 3
console.log(max2(-1, -2)); // Résultat attendu: -1
