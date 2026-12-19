// updated: 2026-12-16
const PREMIUM_RESOURCES = [
  {
    title: "Script OSINT : Vérificateur de Pseudos (Python)",
    category: "Scripts OSINT",
    description: "Script Python modulaire pour automatiser la vérification de pseudos sur les principales plateformes publiques.",
    code: `import requests

platforms = {
    "GitHub": "https://github.com/{}",
    "Twitter/X": "https://x.com/{}",
    "Reddit": "https://www.reddit.com/user/{}"
}

def check_user(username):
    for name, url in platforms.items():
        target = url.format(username)
        r = requests.get(target, headers={"User-Agent": "Mozilla/5.0"})
        print(f"[{name}] -> Status {r.status_code}")

if __name__ == "__main__":
    check_user("analyste_pro")`
  },
  {
    title: "Checklist OPSEC Opérationnelle (Markdown)",
    category: "Fichiers OPSEC",
    description: "Modèle de checklist à suivre rigoureusement avant de mener une investigation sensible en ligne.",
    code: `# Checklist OPSEC Pré-Enquête

- [ ] Utilisation d'un VPN / proxy / environnement isolé
- [ ] Navigateur propre (cookies vidés, pas d'extensions tierces)
- [ ] Persona / compte dédié créé sans lien avec l'identité réelle
- [ ] Désactivation des métadonnées sur les outils de capture
- [ ] Absence d'interaction directe non sécurisée avec la cible`
  },
  {
    title: "Générateur de Dorks Google Avancé (Bash)",
    category: "Scripts OSINT",
    description: "Script Bash rapide pour générer des requêtes de recherche avancées (dorks) pour un domaine cible.",
    code: `#!/bin/bash
echo "Entrez le domaine cible (ex: exemple.com): "
read domain
echo "[+] Dorks générés pour $domain :"
echo "1. site:$domain filetype:pdf"
echo "2. site:$domain inurl:admin"
echo "3. site:$domain intitle:index.of"`
  }
];
