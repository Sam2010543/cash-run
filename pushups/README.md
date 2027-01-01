# 365 push-ups 2027

Push-up challenge voor Sam en Coen: elke dag één push-up meer, van 1 tot 365.
Een losse website zonder inlog. De stand en de video's staan in een eigen
Supabase-project.

## Eenmalig instellen

1. Maak een gratis account en een nieuw project op https://supabase.com.
2. Open in het project **SQL Editor**, plak de inhoud van `setup.sql` en klik **Run**.
3. Open **Settings > API Keys** en kopieer de **Project URL** en de **publishable key**.
4. Zet die twee waarden in `config.js`.

Zonder deze stappen werkt de site als proefstand: afvinken blijft dan alleen
op je eigen toestel en video's worden niet bewaard.

## Goed om te weten

- Er is geen inlog. Iedereen die de link heeft kan afvinken, dus deel hem alleen met elkaar.
- Video's worden in de browser verkleind en versneld voordat ze worden opgeslagen.
  Het gratis Supabase-plan heeft 1 GB opslag voor het hele jaar.
- De publishable key mag openbaar in `config.js` staan. Zet er nooit de secret key in.
