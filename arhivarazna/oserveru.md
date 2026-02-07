Na osnovu tvojih fajlova i dosadašnjeg rada, ovaj projekat koristi kombinaciju nekoliko različitih tipova "servera" i servisa kako bi funkcionisao:



\### ## 1. Database \& Backend Server: Supabase



Glavni "mozak" tvoje aplikacije je \*\*Supabase\*\*. On služi kao:



\* \*\*Baza podataka\*\*: Koristi \*\*PostgreSQL\*\* server sa \*\*PostGIS\*\* ekstenzijom za čuvanje profila majstora i njihovih lokacija.

\* \*\*API server\*\*: Supabase automatski generiše REST API koji tvoj frontend koristi preko `supabase-js` klijenta da bi povukao podatke o majstorima.

\* \*\*Auth server\*\*: Upravlja prijavom korisnika i sigurnošću (RLS politike).



\### ## 2. Razvojni (Development) Server: Vite



Dok radiš na svom kompjuteru, koristiš \*\*Vite\*\* razvojni server.



\* On omogućava da vidiš promene u kodu istog trenutka u pretraživaču (Hot Module Replacement) na adresi kao što je `localhost:8080`.



\### ## 3. Hosting Server: Netlify



Kada završiš kod i pošalješ ga na GitHub, tvoj sajt se "seli" na \*\*Netlify\*\* servere.



\* Netlify služi tvoje statičke fajlove (HTML, CSS, JS) korisnicima širom sveta.



\### ## 4. Infrastructure (Docker)



Ranije si u okviru projekata (poput "Nomad Srbija") koristio \*\*Docker\*\* za pokretanje lokalnih kontejnera, što ti je omogućavalo da imaš identičan serverski setup na svom kompjuteru kao i u produkciji.



\*\*Ukratko\*\*: Tvoja aplikacija je "serverless" arhitekture jer ne održavaš sopstveni fizički server, već koristiš \*\*Supabase\*\* za logiku i bazu, a \*\*Netlify\*\* za isporuku sajta.

