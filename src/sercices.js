const { sqrt, max } = Math;

class ServiceCalcul {
    validateInput(value, fieldName) {
        if (!value) {
            throw new Error(`Le champ ${fieldName} est requis`);
        }
        const num = parseFloat(value.toString().replace(',', '.'));
        if (isNaN(num)) {
            throw new Error(`La valeur de ${fieldName} n'est pas un nombre valide`);
        }
        if (num <= 0) {
            throw new Error(`La valeur de ${fieldName} doit être positive`);
        }
        return num;
    }

    calcul_Nu(G, Q) {
        try {
            const g = this.validateInput(G, 'G');
            const q = this.validateInput(Q, 'Q');
            return 1.35 * g + 1.5 * q;
        } catch (error) {
            throw new Error(error.message || "Erreur dans le calcul de Nu");
        }
    }

    calcul_As(Nu, a, b, fc28, fe, L0, type, ageBeton) {
        try {
            // Validation des entrées avec messages personnalisés
            const nu = this.validateInput(Nu, 'Nu');
            const largeur = this.validateInput(a, 'a');
            const hauteur = this.validateInput(b, 'b');
            const resistance = this.validateInput(fc28, 'fc28');
            const acier = this.validateInput(fe, 'fe');
            const longueur = this.validateInput(L0, 'L0');

            // Calcul des caractéristiques géométriques
            const B = largeur * hauteur;
            const Br = (a - 0.02) * (b - 0.02);
            const u = 2 * (a + b);
            const Ix = a * b * b * b / 12;
            const Iy = b * a * a * a / 12;

            let k;
            switch (type) {
                case "encastré-encastré":
                    k = 0.5;
                    break;
                case "articulé-articulé":
                    k = 1;
                    break;
                default:
                    k = 0.7;
            }

            const lf = k * L0;
            const ix = sqrt(Ix / B);
            const iy = sqrt(Iy / B);
            const lamdax = lf / ix;
            const lamday = lf / iy;
            const lamda = max(lamdax, lamday);

            if (lamda > 70) {
                return {
                    success: false,
                    message: `La valeur de λ = ${lamda.toFixed(2)} est supérieure à 70. Il faut redimensionner la section.`,
                    lamda: lamda
                };
            }

            let alpha;
            if (lamda <= 50) {
                alpha = 0.85 / (1 + 0.2 * (lamda / 35) * (lamda / 35));
            } else {
                alpha = 0.6 * (50 / lamda) * (50 / lamda);
            }

            if (ageBeton === "avant 90 jours") {
                alpha = alpha / 1.1;
            } else if (ageBeton === "avant 28 jours") {
                alpha = alpha / 1.2;
            }

            const As = ((Nu / alpha - Br * fc28 / (0.9 * 1.5)) * 1.15 / fe) * 10000;
            const Amin = max(4 * u, 20 * B);
            const Amax = 500 * B;

            return {
                success: true,
                As: As,
                Amin: Amin,
                Amax: Amax,
                lamda: lamda,
                alpha: alpha
            };

        } catch (error) {
            throw new Error("Des valeurs ne sont pas correctement entrées.");
        }
    }

    getLabelFc28(ageBeton) {
        return ageBeton === "avant 28 jours" ? "fcj [MPa] = " : "fc28 [MPa] = ";
    }
}

module.exports = ServiceCalcul;