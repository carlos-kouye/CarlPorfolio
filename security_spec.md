# Spécification de Sécurité Firestore — Portfolio Carlos Kouye

## 1. Invariants de Données & Accès
1. **Admin unique vérifié** : Seul l'administrateur authentifié avec l'e-mail `kouyecarlos@gmail.com` et `email_verified == true` peut lire les messages de contact, les statistiques de visites, les abonnés newsletter, ou modifier le catalogue (`services`, `projects`, `articles`, `offers`).
2. **Isolation des PII** : `contact_messages` et `newsletter_subscribers` contiennent des e-mails et messages privés. Aucune lecture publique (`get` ou `list`) n'est autorisée sur ces collections.
3. **Création publique contrôlée** :
   - Un visiteur anonyme peut créer un document dans `contact_messages` uniquement avec `status == 'nouveau'`, `createdAt == request.time`, des clés strictement autorisées, et des limites de taille strictes.
   - Un visiteur peut enregistrer une visite dans `site_visits` uniquement avec `createdAt == request.time`, `device in ['desktop', 'mobile', 'tablet']`, et clés strictes.
   - Un visiteur peut s'inscrire dans `newsletter_subscribers` uniquement avec `createdAt == request.time` et un e-mail valide borné.
4. **Catalogue public en lecture** : `services`, `projects`, `offers` et `articles` (publiés pour les visiteurs, tous pour l'Admin) sont lisibles publiquement et modifiables uniquement par l'Admin.
5. **Intégrité temporelle & IDs** : Tous les IDs de documents doivent respecter `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars).

## 2. Les 12 Payloads Adversariaux ("Dirty Dozen")
1. Tentative de lecture (`list`) sur `contact_messages` par un utilisateur non connecté -> REFUSÉ.
2. Tentative de lecture (`get`) sur `contact_messages` par un utilisateur connecté avec un autre e-mail (`intruder@gmail.com`) -> REFUSÉ.
3. Tentative d'accès Admin avec `email == 'kouyecarlos@gmail.com'` mais `email_verified == false` -> REFUSÉ.
4. Envoi d'un message de contact avec champ fantôme (`isAdmin: true`) -> REFUSÉ (`hasOnly`).
5. Envoi d'un message de contact avec `status: 'repondu'` dès la création -> REFUSÉ (`status == 'nouveau'`).
6. Envoi d'un message de contact de 5000 caractères (Resource Poisoning) -> REFUSÉ (`size() <= 1200`).
7. Envoi d'un message de contact avec `createdAt` falsifié dans le passé -> REFUSÉ (`createdAt == request.time`).
8. Enregistrement d'une visite `site_visits` avec un `device` invalide ou un chemin de 1000 caractères -> REFUSÉ.
9. Tentative de suppression d'un `project` ou `service` par un visiteur anonyme -> REFUSÉ.
10. Tentative d'écriture dans `services` avec un ID malveillant de 300 caractères -> REFUSÉ (`isValidId`).
11. Tentative de lecture de `newsletter_subscribers` par un utilisateur connecté non-admin -> REFUSÉ.
12. Tentative d'écriture sur un chemin arbitraire `/admins/fake` -> REFUSÉ (Global Safety Net).
