<script>
    // Initialisation du script lors du chargement complet du DOM
    document.addEventListener("DOMContentLoaded", function() {
        
        // --- 1. Gestion de la barre de navigation (si vous en avez besoin) ---
        const nav = document.getElementById('mainNav');
        if (nav) { // Ajout d'une vérification pour la navbar
            window.addEventListener('scroll', function() {
                if (window.scrollY > 50) {
                    nav.classList.add('scrolled');
                } else {
                    nav.classList.remove('scrolled');
                }
            });
        }
        
        // --- 2. Initialisation du Graphique Chart.js ---
        
        // Récupération des couleurs CSS :
        const primaryColor = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim();
        const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim();
        
        const ctx = document.getElementById('clientGrowthChart');

        // Création du graphique seulement si l'élément Canvas est trouvé
        if (ctx) {
            new Chart(ctx, {
                type: 'line', 
                data: {
                    labels: ['2018', '2019', '2020', '2021', '2022', '2023', '2024'],
                    datasets: [{
                        label: "Clients (en milliers)",
                        data: [0.5, 1.2, 5, 8.5, 12, 15, 18], 
                        
                        // Utilisation de la couleur primaire avec opacité (~25%)
                        backgroundColor: primaryColor + '40', 
                        borderColor: primaryColor, 
                        
                        borderWidth: 3,
                        tension: 0.4, 
                        fill: true,
                        pointBackgroundColor: accentColor 
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false, 
                    plugins: {
                        legend: {
                            display: false, 
                        },
                        title: {
                            display: true,
                            text: 'Croissance Annuelle des Clients (en milliers)',
                            font: {
                                size: 16,
                                weight: '600'
                            }
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            title: {
                                display: true,
                                text: 'Nombre de Clients (K)'
                            },
                            grid: {
                                color: 'rgba(0, 0, 0, 0.05)'
                            }
                        },
                        x: {
                            grid: {
                                display: false
                            }
                        }
                    }
                }
            });
        }
        
    });
</script>