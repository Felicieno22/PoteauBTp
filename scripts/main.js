// Gestionnaire d'interface utilisateur
class UIManager {
    constructor() {
        this.elements = {
            var_G: document.getElementById('var_G'),
            var_Q: document.getElementById('var_Q'),
            var_Nu: document.getElementById('var_Nu'),
            var_a: document.getElementById('var_a'),
            var_b: document.getElementById('var_b'),
            var_fc28: document.getElementById('var_fc28'),
            var_fe: document.getElementById('var_fe'),
            var_L0: document.getElementById('var_L0'),
            label_fc28: document.getElementById('label_fc28'),
            resultat: document.getElementById('resultat'),
            resultContent: document.getElementById('result-content'),
            calcText: document.getElementById('calc-text'),
            calcLoading: document.getElementById('calc-loading')
        };

        this.serviceCalcul = new ServiceCalcul();
        this.initializeEventListeners();
    }

    initializeEventListeners() {
        // Écouteurs pour le calcul automatique de Nu
        this.elements.var_G.addEventListener('input', () => this.calcul_Nu());
        this.elements.var_Q.addEventListener('input', () => this.calcul_Nu());

        // Écouteurs pour le changement de label fc28
        document.querySelectorAll('input[name="var_d"]').forEach(radio => {
            radio.addEventListener('change', () => this.changement_fcj());
        });

        // Animation au chargement
        document.addEventListener('DOMContentLoaded', () => {
            const cards = document.querySelectorAll('.card');
            cards.forEach((card, index) => {
                card.style.animationDelay = `${0.1 + (index * 0.1)}s`;
            });
        });
    }

    showLoading(show) {
        this.elements.calcText.style.display = show ? 'none' : 'inline';
        this.elements.calcLoading.style.display = show ? 'inline-block' : 'none';
    }

    showResult(content, isError = false) {
        this.elements.resultat.style.display = 'block';
        this.elements.resultat.className = `result-section${isError ? ' error' : ''}`;
        this.elements.resultContent.innerHTML = content;
        this.elements.resultat.style.animation = 'fadeInUp 0.6s ease-out';
    }

    calcul_Nu() {
        try {
            const G = this.elements.var_G.value;
            const Q = this.elements.var_Q.value;
            
            if (G && Q) {  // Vérifier que les deux valeurs sont présentes
                const Nu = this.serviceCalcul.calcul_Nu(G, Q);
                console.log('Calcul Nu:', { G, Q, Nu }); // Pour le débogage
                this.elements.var_Nu.value = Nu.toFixed(4);
                
                // Animation de feedback
                this.elements.var_Nu.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    this.elements.var_Nu.style.transform = 'scale(1)';
                }, 300);

                // Réinitialiser le message d'erreur s'il existe
                if (this.elements.resultat.style.display === 'block') {
                    this.elements.resultat.style.display = 'none';
                }
            }
        } catch (error) {
            console.error('Erreur calcul Nu:', error); // Pour le débogage
            this.elements.var_Nu.value = '';
            this.showResult(`<p style="color: var(--error-color);">${error.message}</p>`, true);
        }
    }

    changement_fcj() {
        const ageBeton = document.querySelector('input[name="var_d"]:checked').value;
        this.elements.label_fc28.textContent = this.serviceCalcul.getLabelFc28(ageBeton);
    }

    async calcul_As() {
        try {
            this.showLoading(true);
            await new Promise(resolve => setTimeout(resolve, 500)); // Animation loading

            const values = {
                Nu: this.elements.var_Nu.value,
                a: this.elements.var_a.value,
                b: this.elements.var_b.value,
                fc28: this.elements.var_fc28.value,
                fe: this.elements.var_fe.value,
                L0: this.elements.var_L0.value,
                type: document.querySelector('input[name="var_type"]:checked').value,
                ageBeton: document.querySelector('input[name="var_d"]:checked').value
            };

            const result = this.serviceCalcul.calcul_As(
                values.Nu, values.a, values.b, values.fc28, 
                values.fe, values.L0, values.type, values.ageBeton
            );

            if (result.success) {
                const { As, Amin, Amax } = result;
                if (As > Amax) {
                    this.showResult(
                        `<p style="color: var(--error-color);">La valeur de As = <strong>${As.toFixed(2)} cm²</strong> est supérieure à Amax = <strong>${Amax.toFixed(2)} cm²</strong>.</p>
                         <p style="color: var(--error-color); font-weight: bold;">Il faut redimensionner la section.</p>`,
                        true
                    );
                } else if (As > Amin) {
                    this.showResult(
                        `<p style="color: var(--success-color);">Le résultat est <strong>As = ${As.toFixed(2)} cm²</strong></p>`
                    );
                } else {
                    this.showResult(
                        `<p style="color: var(--secondary-color);">Le résultat est <strong>As = ${Amin.toFixed(2)} cm²</strong> (section minimale)</p>`
                    );
                }
            } else {
                this.showResult(
                    `<p style="color: var(--error-color);">${result.message}</p>`,
                    true
                );
            }
        } catch (error) {
            this.showResult(
                `<p style="color: var(--error-color);">${error.message}</p>`,
                true
            );
        } finally {
            this.showLoading(false);
        }
    }

    effacerFormulaire() {
        // Réinitialiser tous les champs
        Object.values(this.elements).forEach(element => {
            if (element.type === 'text') {
                element.value = '';
            }
        });
        
        // Réinitialiser les radios
        document.getElementById('type1').checked = true;
        document.getElementById('age1').checked = true;
        
        // Masquer le résultat
        this.elements.resultat.style.display = 'none';
        
        // Réinitialiser le label
        this.changement_fcj();
    }
}

// Initialisation
const ui = new UIManager();

// Exposition des fonctions pour l'interface HTML
window.calcul_As = () => ui.calcul_As();
window.effacerFormulaire = () => ui.effacerFormulaire();