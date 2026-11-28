-- Suivi de la récupération de l'historique en ligne par l'overlay (100 % local) avant l'arrêt du
-- service : `POST /api/v1/history/imported` passe le drapeau à true ; sert uniquement à prévenir
-- par e-mail les comptes qui ne l'ont pas fait. Colonne ajoutée avec défaut : le code précédent
-- l'ignore.
ALTER TABLE "users" ADD COLUMN "history_imported" boolean DEFAULT false NOT NULL;
