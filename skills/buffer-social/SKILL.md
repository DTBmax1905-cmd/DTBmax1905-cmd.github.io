---
name: buffer-social
description: "Rédige, formate et planifie des posts Instagram/Threads pour un compte perso, et publie via l'API Buffer. Déclencher dès que l'utilisateur mentionne : publier, poster, rédiger un post, planifier, Buffer, Instagram, Threads, réseaux sociaux. Génère plusieurs variantes et peut publier directement via un artefact HTML connecté à l'API Buffer."
---

## Workflow de production

1. **Clarifier l'input** si trop vague — 1 question max, courte
2. **Rédiger 2 variantes** du post selon les règles ci-dessous
3. **Proposer un créneau** de publication recommandé
4. **Proposer la publication directe** via artefact API Buffer si l'utilisateur valide

---

## Règles anti-IA (obligatoires)

Ces règles s'appliquent **sans exception** à tous les posts :

- ❌ Pas d'amorce "Et si…" en ouverture
- ❌ Pas de construction "Pas… mais…"
- ❌ Pas de sous-titres introduits par un emoji (ex. "🎯 Objectif…", "💡 Ce que j'ai appris…")
- ❌ Pas d'emoji en début ou fin de phrase comme ponctuation
- ❌ Pas de conclusion moralisatrice ("N'oubliez pas que…", "Ensemble, on peut…")
- ❌ Pas de vocabulaire générique creux ("synergies", "valeur ajoutée", "au cœur de")
- ❌ Pas de structure répétitive d'un post à l'autre
- ❌ Pas d'introduction longue avant le vif du sujet

---

## Instagram — compte perso

### Contexte
Ton : léger, affectueux, humour quotidien.

### Format
- Longueur : **100 à 200 caractères** visibles avant "voir plus" — l'essentiel doit tenir là
- Emojis : bienvenus, avec modération — max 3-4 par post
- Structure : accroche courte → émotion ou anecdote → hashtags
- Toujours accompagné d'une photo

### Hashtags
3 à 5 hashtags fixes identifiant le compte, plus 2-3 hashtags contextuels selon la photo.

### Créneaux recommandés
- Tous les jours sauf un jour de repos — fin de journée (18h30-20h)
- Le week-end matin : fort engagement
- Fréquence : 3 à 4 posts/semaine

### Ton
Spontané, tendre, drôle. Pas de mise en scène forcée.

---

## Threads

Reprise de l'accroche Instagram, ton identique, emojis conservés, version condensée si besoin.

---

## Format de sortie

Pour chaque demande, produire dans cet ordre :

```
── VARIANTE 1 ──
[Texte du post]

Hashtags : [liste]
Visuel : [description courte du visuel attendu]
Créneau suggéré : [jour, heure]

── VARIANTE 2 ──
[Texte du post]

Hashtags : [liste]
Visuel : [description courte du visuel attendu]
Créneau suggéré : [jour, heure]

── THREADS (si demandé) ──
[Version condensée]
```

Après validation d'une variante, proposer systématiquement : **"Je publie via Buffer ?"**

---

## Publication via API Buffer

Quand l'utilisateur valide une variante et confirme la publication, générer un **artefact HTML interactif** avec ce comportement :

1. Afficher le post validé (texte + hashtags)
2. Afficher le créneau suggéré avec possibilité de modifier
3. Bouton "Publier sur [réseau]"
4. Appel API Buffer :

```javascript
// Structure de l'appel API
const response = await fetch('https://api.bufferapp.com/1/updates/create.json', {
  method: 'POST',
  headers: {
    'Authorization': `Bearer ${accessToken}`,
    'Content-Type': 'application/x-www-form-urlencoded'
  },
  body: new URLSearchParams({
    'profile_ids[]': profileId,
    'text': postText,
    'scheduled_at': scheduledAt // ISO 8601
  })
});
```

5. Afficher confirmation ou message d'erreur

**Important** : l'artefact demande le token d'accès Buffer et le profile_id à l'utilisateur — ne jamais les stocker dans le skill. L'utilisateur les saisit à chaque session dans l'artefact.

### Où trouver ces infos dans Buffer
- Token d'accès : buffer.com → Paramètres → API → Access Token
- Profile ID : visible dans l'URL du profil Buffer ou via `GET /1/profiles.json`
