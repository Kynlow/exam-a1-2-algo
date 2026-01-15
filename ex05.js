// ex05.js

function dernierElement(tab) {
	if (tab.length == 0 || !tab) {
		return null;
	}
    let total = ""
	for (let i = 0; i < tab.length; i++) {
        total = tab[i]
    }
    return total
}

console.log(dernierElement([10, 20, 30])); // Résultat attendu: 30
console.log(dernierElement(["JS", "HTML"])); // Résultat attendu: "HTML"
console.log(dernierElement([])); // Résultat attendu: null
