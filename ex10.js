// ex10.js

function filtrerDoublon(tab) {
	let final = [];
	for (let i = 0; i < tab.length; i++) {
		for (let j = i + 1; j < tab.length; j++) {
			if (tab[i] === "") {
				break;
			}
			if (tab[i] === tab[j]) {
				final.push(tab[i]);
				tab[j] = "";
				break;
			}
		}
	}
	return final;
}

console.log(filtrerDoublon([1, 2, 3])); // Résultat attendu: [1]
console.log(filtrerDoublon([1, 1, 2, 2, 3])); // Résultat attendu: [1, 2]
console.log(filtrerDoublon([1, 1, 4, 3, 4, 2])); // Résultat attendu: [1, 4]
console.log(filtrerDoublon([0, 0, 16, 25, 24, 16, 24, 2, 16, 4])); // Résultat attendu: [0, 16, 24]
