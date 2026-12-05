## v656
- Spin Roller!: nuova icona (slash-circle-02 di Untitled UI) con un piccolo pallino nero al centro.

## v655
- Schermata d'ingresso: nome e compleanno con etichetta e «obbligatorio», compleanno in due campi grandi come il nome, tasto «Chiedi di entrare» spento finché mancano, nota che non si potranno cambiare.

## v654
- Bustine: le nuove bustine arrivano ogni giorno a mezzogiorno (12:00 ora italiana) invece che a mezzanotte; conto alla rovescia, testi e notifica aggiornati. Da rifare il deploy della funzione push (supabase/push-function.ts).

## v653
- Spin Roller!: la bacchetta ora viene spinta dal piolo che arriva, poi scatta indietro con un piccolo rimbalzo a molla (prima oscillava a dente di sega).

## v652
- Spin Roller! (con il punto esclamativo ovunque). Non si può più uscire dal gioco, solo cambiare carta. Banner in chat solo se il gioco è attivo o l'estrazione non è ancora vista; lo storico resta nella bolla. Il popup info nasconde la barra di scelta.
- SQL 14 (rimuove spin_leave).

## v651
- Spin Roller: bacchetta azzurra e più in alto sui pioli; la ruota non si sposta più a fine estrazione; avatar dei partecipanti nella bolla; tempo compatto (−11:59:55) in bolla, banner e scelta carta.

## v650
- Spin Roller: il riepilogo del vincitore salta l'animazione dello scambio e va dritto alla schermata come le bustine; include anche la tua carta messa in palio che ti torna.

## v649
- Spin Roller: se vinci tu, dopo il popup "Continua" mostra il riepilogo come le bustine aperte (carte nuove, contatori album/Pokédex). Se perdi, solo "Chiudi".

## v648
- Spin Roller: nuova icona (banner e bolla in chat).

## v647
- Spin Roller: dopo il popup del vincitore niente animazione stile scambi; le carte vengono comunque aggiunte/tolte dall'album.

## v646
- Spin Roller: spicchi con i colori delle pagine dell'album (Zaffiro, Oro, Rubino, Smeraldo, Argento, Giallo, Blu, Verde, Rosso; niente texture).

## v645
- Spin Roller: suono dei pioli "legno" (un tic per ogni piolo che la bacchetta supera, rallenta con la ruota) e arpeggio finale.

## v644
- Spin Roller (nome con le maiuscole ovunque): durata 12 ore; descrizione sotto il titolo con (i) che spiega il gioco; simboli di rarità e holo nella scelta della carta e nell'elenco.
- Le carte degli altri restano segrete fino all'estrazione (anche lato database). Si può cambiare carta o uscire finché il tempo non scade; il + con un gioco in corso apre quello attivo.
- Bolla "Spin Roller" in chat (timer, partecipa/cambia carta, avvia estrazione, risultato con le carte e il vincitore) e banner più sottile in cima.
- Ruota: un spicchio per ogni unità di rarità (stessi colori dei set dell'album, spicchi vicini), pioli tra gli spicchi e bacchetta che scatta; più lenta (9 s) e con suoni; non parte da sola ma con "Avvia l'estrazione"; schermata bloccata, non si trascina.
- A ruota ferma popup con tutte le carte in palio e il vincitore, poi "Continua" al riepilogo stile scambi. A fine gioco "Esci" e "Nuovo" fissi in basso.
- SQL 13 (12 ore, carte segrete, spin_players/leave, tipo bolla in chat) da eseguire su Supabase.

## v643
- Spin roller: a fine estrazione il riepilogo è quello degli scambi (animazione, carte ricevute/date, nuove in album e Pokédex).

## v642
- Dev: simulazioni Spin roller (3, 5, 8 giocatori) in Impostazioni > Scene video.
- Spin roller: avatar sempre dritti mentre la ruota gira.

## v641
- Spin roller: mini-gioco nella chat della community. Una doppia a testa, 24 ore, minimo 3 giocatori; ruota con spicchi in base alla rarità, estrazione sul server, il vincitore prende tutte le carte. Voce nel menu + della chat e banner in alto.
- Swipe indietro dal bordo sinistro sulle pagine community/collezioni.
- SQL 12 (spin_games, spin_entries, spin_start/join/finish) eseguito su Supabase.

## v640
- Vedi collezione: titolo "Collezione" (non più troncato).
- Test: suite completa rivista, test obsoleti aggiornati.

## v639
- Pikachu di compleanno: nome digitale "Pikachu di <utente>".

## v638
- Amici: "Vedi collezione" apre la scelta Preferiti / Bacheche dell'amico (sola lettura, carte apribili). Le bacheche ora si sincronizzano con la community.
- Pikachu di compleanno: nome (e data) scritti a mano sulla carta e nome digitale col nome utente; in dev c'è il pulsante in Impostazioni > Scene video.
- Ordine membri: colonna data ingresso creata su Supabase.

## v637
- Chat: il messaggio si cancella solo tenendo premuto.
- Pillole (PokéBank, Offri, Scambio): mai Promo; sempre tutti i set sbloccati, anche vuoti.
- Community: membri in ordine (tu, Admin, poi per data di ingresso). La data richiede SQL 11 (senza, l'ordine resta quello di prima).

## v635
- Avatar e miniature: niente lampeggi in Account e Scambi (immagini caricate subito, pagina non ridisegnata se identica).
- Protezione: il cambio modalità Dev/App con doppio tocco su Account solo con tocchi veri (possibile causa del salto all'Account).

## v634
- Pop-up bustine: "Prossime bustine tra…"; "Fino a un massimo di 6" subito sotto "3 nuove bustine ogni giorno".

## v633
- Pokédex: le alternative di una carta ora includono anche i Gym (Heroes e Challenge), solo se sbloccati; il nome del Pokémon resta pulito (senza "di Brock").

## v632
- Versione pubblica 1.0 per tutti; build (v632), debug a 5 tocchi, ?dbg e Diagnostica solo in dev.

## v631
- Versione app spostata in fondo alle Impostazioni (5 tocchi veloci sulla versione aprono il debug).
- Chat: miniature Cerco/Offro ingrigite solo se il Cerco è stato ottenuto da chi cercava o l'Offro non è più doppio per chi offriva.
- Pokédex in orizzontale: tolta la fascia vuota in alto.

## v630
- Bustine: "Prossime bustine tra…"; nel pop-up "Fino a un massimo di 6".
- Offri: barra Scegli le carte alla stessa posizione/larghezza delle altre barre in basso.
- Chat · Cerco: miniature (anteprima e messaggio) a colori; ingrigite solo quelle già ottenute.

## v629
- Scambio Offri/Chiedi: pillole allineate al margine sinistro come le carte.
- Testo sotto PokéBank e Scambi (con la (i)) allineato a sinistra.
- Missioni: "Completate" nello stesso stile di "Doppie totali".

## v628
- Lente di ricerca in alto anche in Scambio Offri/Chiedi; Offri: lente e x non ricreano più le carte (niente lampeggio).
- Miniature: caricamento/decodifica immediata nelle pagine community e PokéBank (meno lampeggi ovunque).
- Pillole dei set con icona e senza numero (Offri, Scambio, PokéBank), sempre nella stessa posizione; tolti i nomi dei set sopra le carte.
- Offri/Chiedi: titoletti "Mancanti…" e "Le ha già/Le hai già" sempre presenti, anche a 0.
- PokéBank: spaziature tra pillole, Doppie totali e carte; placeholder ricerca "Cerca…" come in album.

## v627
- Offri: la lente di ricerca è in alto a destra, come nell'album; si allarga accanto al titolo con la (x) a destra. Barra Annulla/Conferma in basso.

## v626
- Offro: titolo "Offri", nessun lampeggio al tocco, contorno blu sulle carte scelte, barra Annulla/Conferma come l'album, ricerca con lente in basso come nell'album.
- Cerco: anteprima ingrigita anche con una sola carta; SQL 10 (campo carta più lungo) necessario per inviare più di 6 carte.

## v625
- Chat · Offro: scegli fino a 10 doppie (solo set sbloccati, quantità e segno holo) e conferma.
- Chat: tocco su una bolla Cerco/Offro di un altro apre lo Scambio con le carte già selezionate (modificabili). Bolla chiusa quando tutte le carte sono ottenute.

## v624
- Chat · Cerco: ora si apre il tuo album (come Esibisci): scegli fino a 10 carte che ti mancano (non quelle che hai, né ?/promo, né set bloccati). In chat compaiono miniature ingrigite.

## v623
- Chat: il foglio del + con la tastiera aperta ha lo sfondo grigio fino in fondo allo schermo, anche dietro la tastiera.

## v622
- Chat: il foglio del + con la tastiera aperta arriva fino alla tastiera, con «Annulla» sopra la barra di scrittura che resta nascosta.

## v621
- Diagnostica: il riquadro dei 5 tocchi in alto a sinistra ora elenca anche gli ultimi cambi di pagina (tocco o codice) per capire il ritorno casuale su Account.

## v620
- Chat: il + con la tastiera aperta mostra lo stesso foglio «Allega una carta» di quando la tastiera è chiusa, ma sopra la barra di scrittura (la tastiera resta aperta). Tolto il menu alternativo.
- Pop Pack: (<) al posto della (x), a sinistra prima del titolo; la pastiglia resta a destra.
- Scambi: (<) funziona (chiude la pagina) e il titolo non è più coperto.

## v619
- PokéBank e Scambio: pillole dei set (solo quelli sbloccati) per passare da un set all'altro; la selezione resta tra un set e l'altro. Nello Scambio la (x) è diventata (<) a sinistra.

## v618
- Frecce (<) a sinistra al posto della (x): Community, Missioni, PokéBank, bustina selezionata e Pop Pack, pagina Scambi e profilo amico. Chat, Posta e Simulatore hanno solo la (<).
- Restano (x): carta aperta, Bacheche, Album, Preferiti, popup informativi, «Scambio concluso».
- PokéBank: la pastiglia (Pokédollari e Pop Pack) va al margine destro.

## v617
- Sblocco set: servono l'85% del blocco precedente (prima 80%) e la data 15 gennaio 2027. Toccando un set bloccato si apre un foglio con due spunte (percentuale e «Disponibile dal 15 gennaio»).
- Pop Pack: costo 50 Pokédollari; nei Pop Pack la rara è holo 1 volta su 2 (moltiplicatore POPHM = 1,5; le bustine normali restano 1/3).
- Bustine: «3 nuove bustine ogni giorno» e nota sul massimo di 6 accumulabili.
- Bug: quando si sbloccano i set mentre sei nelle bustine, le pillole non restano più grigie.
- Missioni: «Completate» ora è un divisore come quelli del Pokédex.
- Filtri album: tolta l'opzione Preferite (c'è già l'album Preferiti).

## v616
- Selettore carte (Cerca/Offri/Esibisci): si apre sempre in cima, con la ricerca visibile, senza spazio vuoto.

## v604
- Scelta carta da album (bacheche, Esibisci, foto profilo): la barra Scegli carta / Annulla / Conferma prende il posto del menu principale invece di sovrapporsi.
- Codici di accesso per l'admin: ogni utente salva da solo la copia (anche alla creazione dell'account), nessuna azione richiesta.
- Chat: barra di scrittura meno alta con la tastiera aperta; sfumatura solo in alto e più corta, in basso i messaggi arrivano fino a fine schermo.
- Chat: chiudendo una carta esibita non si vede più la pagina dei preferiti; schermo di copertura dello stesso colore della chat, e fascia in alto che segue il cambio.
- Profilo degli altri: tolte le Carte doppie; ora Bustine aperte, Carte ottenute, Carte scoperte (x/y) e Set completati (x/y), con lo stesso stile delle statistiche personali (pubblicate insieme alla collezione; fino al loro prossimo aggiornamento mostrano un trattino).

## v615
- Chat: con la tastiera aperta il tasto + mostra il menu (Cerca/Offri/Esibisci) sopra la barra di scrittura, dentro la chat, senza chiudere la tastiera (il foglio in basso finiva sotto la tastiera).

## v614
- Chat: tastiera iOS scura quando l'app è in modalità notte (prima restava chiara).

## v613
- Chat: il tasto + con la tastiera aperta apre il menu subito al tocco (prima la tastiera si chiudeva, il tasto si spostava e il tocco andava perso: menu mai visibile).

## v612
- Carta esibita dalla chat: in entrata il fondo è chiaro in modalità chiara e nero in modalità scura, come in uscita.
- Trascinando una carta diversa dalla prima, la tasca della prima si spegne anche quando la tasca della carta trascinata è su un'altra pagina.

## v611
- Nuove carte da inserire: la tasca della prima carta della lista pulsa sempre (anche senza trascinare); trascinando un'altra carta pulsa la sua tasca e, se la lasci, torna a pulsare quella della prima. Le carte successive alla prima sono sbiadite con un velo bianco.

## v610
- Ripristinato il campo di testo normale della chat (la versione modificabile non toglieva la barra ^ v ✓, che è di iOS e non si può nascondere dal web).
- Numero di versione piccolo accanto a "Chat della community", per capire quale versione è caricata.

## v609
- Carta esibita dalla chat: nascondo anche le pagine dell'album interne (#pg restava visibile e si vedeva volare la carta verso la pagina preferiti in apertura e chiusura).

## v608
- Carta esibita dalla chat: mentre è aperta (e in entrata/uscita) tutta la pagina dietro resta nascosta, niente più lampi dell'album/preferiti.
- Chat: il menu del + si vede anche con la tastiera aperta (la tastiera si chiude prima).

## v607
- Chat: campo di scrittura riscritto come testo modificabile (stesso stile) per provare a togliere la barra grigia ^ v ✓ sopra la tastiera di iOS.

## v606
- Chat: trascinando verso il basso (sui messaggi o sulla barra di scrittura) la tastiera si chiude.

## v605
- Chat: con la tastiera aperta l'intestazione resta ferma (prima la chat veniva spostata di 14px verso l'alto e i bottoni finivano sotto la barra di stato).

## v603
- Chat: tolto il bordino chiaro in alto sulle bolle blu.
- Chat: il tasto + tornava a vedersi solo uscendo dalla chat (il foglio veniva nascosto dalla regola che nasconde la pagina sotto): ora si vede subito. Voci all'imperativo: Cerca / Offri / Esibisci una carta.
- Chat: i messaggi scorrono dietro intestazione e barra di scrittura, con sfumatura prima di sparire.
- Admin: nel profilo di un membro compare il suo codice di accesso, sopra "Rimuovi dalla community" (solo per l'admin; ogni utente salva una copia leggibile solo dall'admin, tabella `profile_secrets`, carddex-supabase-10.sql).
- Scelta carta: in Offri contatore delle copie e simbolo holo (stessi stili dell'album); in Cerca le carte sono ingrigite come quelle mancanti, con simbolo holo.

## v602
- Chat: reazioni raddoppiate. Due aggiornamenti della chat in contemporanea aggiungevano due volte lo stesso utente; ora la lista si costruisce a parte e i doppioni non si mostrano.

## v601
- Chat: reazioni nella stessa posizione (a cavallo del bordo inferiore) sui messaggi tuoi e degli altri; sistemato uno spazio extra di 12px tra gli elementi di un messaggio (nome, testo, carta) che falsava le spaziature; la coda dell'ultimo messaggio resta anche con la reazione.

## v600
- Community: tolto il riquadro con i membri; il numero è accanto al titolo Membri. Accanto al nome dell'admin compare "Admin" (a te "Tu · Admin").
- Chat: bubbles di Cerco/Offro/Esibisco tutte della stessa larghezza (orario in basso a destra senza togliere spazio al nome); spaziature uniformi (la carta non aggiunge più 4px, il separatore del giorno non raddoppia, l'orario a capo non esce più dalla nuvoletta).
- Chat: reazione con doppio tap (un solo cuoricino per utente, con gli avatar di chi l'ha messa; nuova tabella `chat_reacts`, carddex-supabase-9.sql). Il tap singolo su carta/messaggio proprio aspetta una frazione di secondo per distinguere il doppio tap.
- Chat: aprendo una carta esibita non si vede più la pagina rossa dei preferiti: schermo scuro finché la carta è pronta.

## v599
- Chat in stile WhatsApp: nome in blu grassetto dentro la nuvoletta del primo messaggio di ogni serie (anche sulle carte); messaggi consecutivi più vicini e serie più distanziate; angolo a coda sull'ultimo messaggio di ogni serie, vicino all'avatar.

## v598
- Foto profilo: ritaglio preciso dell'illustrazione, tarato sul riquadro reale delle carte (serie classiche e serie EX) con cerchio inscritto nel riquadro.

## v597
- Chat: avatar degli altri sull'ultimo messaggio di ogni serie; nuova icona della chat.
- Foto profilo: puoi scegliere l'illustrazione di una carta dell'album (stessa selezione delle bacheche), ritagliata nel cerchio; di default resta l'iniziale. Visibile a tutti nella chat e nei Membri (nuova colonna `avatar`, carddex-supabase-8.sql).

## v596
- Chat: orario piccolo dentro la nuvoletta (in basso a destra, anche sulle carte) invece che sotto ogni messaggio.

## v595
- Chat: scorrendo in alto/basso con la tastiera aperta la schermata non viene più trascinata e non traballa (bloccato il trascinamento a fine corsa, niente più inseguimento dello scorrimento).

## v594
- Chat: toccando Invia o + con la tastiera aperta basta un tocco (prima il primo tocco chiudeva solo la tastiera).

## v593
- Chat: con la tastiera aperta non si intravede più la pagina Account sotto la barra di scrittura (nascosta mentre la chat è aperta).

## v592
- Chat: niente frase automatica con Cerco/Offro/Esibisci (solo la carta).
- Chat: sistemato il layout dopo l'invio (la chat non resta più ristretta con la tastiera chiusa), niente più scroll forzato che faceva traballare la lista.

## v591
- Chat: con la tastiera aperta la chat si adatta alla parte visibile dello schermo (focus sull'input + visualViewport, con stima se iOS non segnala la tastiera).

## v590
- Chat: al posto di Cerco e Offro c'è un pulsante + nel cerchietto che apre il menu Cerco / Offro / Esibisci.
- Nuovo Esibisci: scegli una carta dall'album con la stessa selezione delle bacheche (Annulla / Conferma); in chat compare la miniatura e toccandola gli altri la aprono in grande, come nell'album, poi tornano in chat.
- Barra di scrittura: con la tastiera aperta ora segue la parte visibile dello schermo misurando lo scarto reale (prima poteva finire sotto la tastiera).
- Messaggi miei: sempre allineati a destra (bolle ora non più dei bottoni, testo a sinistra).
- I fogli del menu (anche "Rimuovi dalla community") ora compaiono sopra la schermata Community invece che dietro.
- Richiede l'aggiornamento SQL in fondo a carddex-supabase-7.sql (già eseguito).

## v589
- Nuova chat di gruppo nella pagina Community (da Account → Community): riga "Chat della community" in cima, un solo canale per tutti i membri approvati, solo in app (nessuna notifica fuori dall'app). Messaggi con nome e ora, i propri si cancellano toccandoli.
- Pulsanti Cerco e Offro: Cerco apre le carte che non hai (per set, con ricerca per nome), Offro le tue doppie. La carta scelta compare nel messaggio e un tocco sulla carta di un altro apre il suo profilo per proporre lo scambio.
- Pallino blu sull'icona Account, sulla riga Community e numero sulla riga Chat quando ci sono messaggi nuovi.
- Richiede il file carddex-supabase-7.sql da eseguire una volta in Supabase (tabella chat_msgs, solo membri approvati, ultimi 200 messaggi).
- Test: tests/chat.js (simulazione offline).

## v588
- Solo DEV, Scene video: nuova scena "Missione Mew antico". Apre le missioni con la missione "Un Pokémon misterioso" già pronta (le missioni di prova DEV spariscono), il riscatto fa partire l'animazione completa con la carta segreta da girare e l'effetto promo, poi si apre la carta. Non salva nulla: chiudendo il pannello tutto torna com'era.
- PullBinder invariato (c51).

## v587 / PullBinder c51
- Bacheche, ingresso delle carte: movimento della carta più ordinato e fluido (arriva, sosta ferma davanti alla teca, poi scivola dritta rimpicciolendosi nello spazio, senza oscillazioni).
- Suoni: il suono di scorrimento ora parte durante il movimento della carta verso lo spazio; tolti il suono quando la carta è già dentro e il suonino di completamento. Resta un solo suono finale, quando il vetro si appoggia.
- Al posto dei coriandoli, nel finale cadono scintille dorate e bianche.

## v586 / PullBinder c50
- Bacheche, ingresso delle carte: il vetro che scende è il vetro vero della teca (prima non c'è, arriva a carte posate e poi resta com'è di default), non più un secondo vetro sovrapposto.
- Bacheca in legno: la carta grande arriva interamente davanti alla teca, senza essere coperta dal tetto e dai bordi, finché rimpicciolendosi non entra nello spazio.

## v585 / PullBinder c49
- Bacheche, nuovo ordine dell'animazione: la carta arriva davanti alla teca, sosta con l'alone dorato, poi si rimpicciolisce ed entra nello spazio. Alla fine, a carte posate, il vetro scende sulla teca e solo quando si appoggia scattano il suono finale, l'esplosione di luce, il riflesso e i coriandoli. Per ogni carta resta un piccolo effetto di appoggio.

## v584 / PullBinder c48
- Bacheche: il pallino di scorrimento che compare trascinando sui pallini delle pagine ora è centrato sul pallino (era più in basso). Corretto in modo che resti allineato anche se la pagina è spostata dal bordo dello schermo.
- Animazione d'ingresso delle carte: onde di luce e scintille centrate sulla carta.

## v583 / PullBinder c47
- Bacheche: l'ingresso delle carte è molto più scenografico. Ogni carta scelta vola grande al centro con un alone dorato, poi si posa nella teca con onda di luce, scintille, rimbalzo della teca e lampo sul vetro. Con l'ultima carta passa anche un riflesso di luce sulla teca e piovono coriandoli. Suoni e vibrazione a ogni impatto.

## v582 / PullBinder c46
- Bacheche in legno: toccare uno spazio vuoto non apriva la scelta della carta (la teca 3D copriva gli spazi); ora funziona con 1, 2 e 3 carte.
- Nuova animazione: scelte le carte dall'album, entrano nella bacheca una dopo l'altra (arrivano ingrandite, si posano con un lampo di luce, suono e vibrazione per ogni carta).

## v581
- Animazione dello scambio: il nome dell'altro utente, in alto, ora è dritto (era capovolto).

## v580
- Solo DEV: nuova sezione "Scene video" in Impostazioni, per registrare il trailer. Tre scene con le animazioni vere e dati finti: scambio Giovannino/Pierpiero (Haunter contro Graveler), bustina Charizard (energia incolore doppia, poi Charizard holo), Pikachu che si registra nel Pokédex con lo scorrimento. Il salvataggio torna com'era (stesso meccanismo dei Lucky/God forzati).
- Interruttore "Ripresa pulita": nasconde badge DEV, riga di debug e pulsanti Normale/Lucky/God; si spegne da solo al riavvio.

## v579
- Offri/Chiedi: il testo in basso torna corto ("Massimo 10 carte, delle stesse rarità"), così sta su una riga e la barra non si allarga.
- Pagina amico: il pulsante mostra il contatore del giorno ("Proponi uno scambio 3/10"); a 10/10 diventa "Limite raggiunto 10/10" e si disattiva.
- Proposte in arrivo: il tempo che manca non viene più tagliato ("scade tra 23 h", i minuti compaiono solo nell'ultima ora o due).

## v578
- Offri/Chiedi: il testo in basso dice "Massimo 10 carte al giorno per amico, delle stesse rarità" (prima "Massimo 10 carte, ..."), così il limite giornaliero si capisce senza aggiungere altre scritte.

## v577 / PullBinder c45
- Suono della barra di luce che scopre il Pokémon nuovo nel Pokédex: volume un pelo più alto (circa +15%), in entrambe le app.

## v576
- Scambi: limite di 10 carte al giorno per ogni coppia di amici (giorno solare, mezzanotte ora italiana), contato sugli scambi accettati. Offri/Chiedi mostra il massimo rimasto ("Offri (0/4)", "Oggi con Giulia puoi scambiare ancora 4 carte"); a zero Invia e "Proponi uno scambio" sono disattivati; non si può accettare una proposta che supera il limite.
- Server: carddex-supabase-6.sql (da eseguire una volta in Supabase) applica lo stesso limite a invio e accettazione. Senza, il limite vale solo nell'app.
- Simulatore: gli scambi di esempio sono datati 2 giorni fa, così non consumano il limite. Test tests/trade_day.js.

## PullBinder c44
- Segnalini sulle miniature uniformati come in PullTime (v574/v575): cerchi da 20px (16px nel riepilogo e negli scambi), stile scuro con bordo chiaro, oro per holo e nuovo Pokémon; modalità notte: rarità e Pokédollari neri con simbolo bianco (in chiaro restano bianchi), contatori − / + con bordo uniforme.

## v575
- Modalità notte: rarità e Pokédollari sulle carte di PokéBank e Scambi ora sono neri con simbolo bianco (come gli altri segnalini); i contatori − / + hanno lo stesso bordo chiaro. In modalità chiara restano bianchi.

## v574
- Segnalini sulle miniature uniformati: cerchi da 20px (16px nel riepilogo bustine e negli scambi), stile scuro con bordo chiaro, oro solo per holo e nuovo Pokémon. Nota ora tonda come gli altri, "3x" alto 20px. Angoli come prima (preferita alto sx, holo alto dx, quantità basso sx, nota/numero tasca basso dx); nel riepilogo "NUOVA!"/"2x" restano in alto a sinistra e l'holo in alto a destra.
- Test tests/pk_badges.js.

## v573
- Carte nuove (promo/missioni) da inserire nelle tasche: le tasche con il punto interrogativo mostrano ora il numero di posizione, e la carta in attesa resta "?" (nessuna anteprima) con la luce pulsante, finché non la metti dentro; poi appare la carta vera.
- Messaggio "Trascina ogni carta nel suo spazio": sparisce appena tocchi un punto qualsiasi dello schermo (anche prima che compaia). Compare una volta per ogni gruppo di carte nuove, quindi anche dopo PopPack → "Vai all'album" nella stessa sessione.
- Test tests/aq_my.js.

## v572
- PullTime: barra menu in basso ancorata al fondo della pagina (come PullBinder c43), non più nel flusso del layout: non può essere spinta giù cambiando pagina. Posizione e aspetto identici in 8 schermate (verificato pixel per pixel); fascia in alto intatta.

## PullBinder c43
- Barra menu in basso ancorata al fondo della pagina (non più nel flusso del layout, come in PullTime): non può più essere spinta giù cambiando tra Album/Pokédex. Posizione e aspetto identici (verificato pixel per pixel), fascia in alto intatta. Test tests/navpin.js.

## PullBinder c42
- Preferiti: "ALBUM PREFERITI" + numero carte sopra le pagine.
- Registrazione Pokédex: pausa 0,45 s prima di suono/animazione carta completata; suono scansione +30%.

## v571
- Simulatore scambi (dev): prova animazione "10 contro 10 (massimo)" al posto di 8 contro 8; test aggiornati.

## v570
- Scambi: testo barra "Massimo 10 carte, delle stesse rarità" (con virgola).

## v569
- Scambi Offri/Chiedi: "Massimo 10 carte delle stesse rarità" sostituisce "Servono le stesse rarità" nella barra in basso; tolta la riga extra sotto la barra, barra di nuovo nella posizione originale.

## v568
- Scambi: limite di 10 carte per lato. Contatori Offri (n/10) / Chiedi (n/10), toast "Limite di 10 carte raggiunto" se provi ad aggiungerne, nota "Massimo 10 carte delle stesse rarità" in fondo. Togliere resta sempre possibile.

## v567
- Preferiti di un amico: sopra le pagine "ALBUM PREFERITI DI <nome>" + numero carte.

## v566
- Suggerimento "Trascina ogni carta nel suo spazio": compare solo al primo set con carte nuove della sessione.
- Suono della scansione Pokédex leggermente più alto (+30%).

## v565
- Lucky Pack: la rara extra sostituisce una comune (non più una non comune): 3 non comuni + 2 rare. Probabilità delle rare invariate (prima rara 1/3 holo, seconda holo garantita).

## v564
- Registrazione carta Pokédex: dopo la fascia di luce attende 0,45 s prima del suono e dell'animazione di carta completata (niente più sovrapposizione col campanellino).

## v563
- Fascetta Pop Pack: la cornice ha ai lati la stessa distanza dal testo che ha in verticale (meno larga).

## v562
- Pop Pack: la scritta "POP PACK · 5 CARTE" sparisce subito al tocco della bustina scelta.
- Preferiti: sopra le pagine "ALBUM PREFERITI" + numero di carte presenti (senza completamento).

## v561 (PullTime)
- Fascetta POP PACK: scritta centrata nella fascia (anche in verticale, secondo le misure del font) e contorno a riquadro attorno alla scritta, stesso blu e stessa texture da timbro; scritta un po' più piccola.
- Scambio: carte della stessa dimensione con qualsiasi numero di carte (prima la singola era più grande); nomi utente sempre alla stessa distanza dalle carte, sopra e sotto.

## v560 (PullTime)
- Fascetta POP PACK: effetto carta (grana, bordi e piega), leggera ombra sul pacchetto, esattamente a metà altezza; la scritta ha sempre la stessa proporzione in tutti i set.
- Popup bustine classiche: "3 bustine ogni giorno" al posto di "Bustine".
- Scambio: la riga in mezzo è ora una sottile striscia di luce (niente più parti scure né allungamento ai lati); via il testo "tocca per saltare" (si salta ancora toccando): al suo posto il tuo nome utente sotto e quello dell'amico sopra.

## v559 (PullTime)
- Messaggio con 0 Pop Pack: "Non hai Pop Pack da aprire. Converti Pokédollari."
- Sotto i pacchetti Pop Pack: "POP PACK · 5 CARTE" in maiuscolo.
- PokéBank: il contatore Pokédollari in fondo si aggiorna subito dopo la conversione automatica in Pop Pack.

## v558 (PullTime)
- Fascetta POP PACK: via "5 CARTE"; scritta stencil più grande (adattata alla fascia) con effetto timbro (inchiostro consumato) nel blu pieno; scompare la fascetta ferma del carosello quando scegli il pacchetto.
- Pop Pack esauriti: chiudendo il riepilogo si torna a PokéBank (se ne hai altri, resti nei Pop Pack).

## v557 (PullTime)
- Pop Pack: corretto un difetto per cui in alcuni set (Base, Rocket) poteva uscire un'energia speciale come non comune/rara; ora mai energie. Test su 1800 estrazioni.

## v556 (PullTime)
- Fascia POP PACK: dritta, quasi opaca (si intravede solo un po' il sotto), senza righe; "POP PACK" grande in font stencil (Stardos Stencil, da Google Fonts) in blu pieno, "5 CARTE" sotto.
- PokéBank: descrizione "Converti doppie in Pokédollari: ogni 40, un Pop Pack!" su una riga.

## v555 (PullTime)
- Fascia POP PACK sul pacchetto: più visibile e 3D (fascetta bianca traslucida che avvolge, bordi ombreggiati, scritta blu stile timbro).
- PokéBank: descrizione su una riga e testo della (i) accorciato.
- Pop Pack: icona Bustine nel menu riporta alle bustine classiche con una breve dissolvenza. Titolo set + completamento come in Bustine; "Pop Pack · 5 carte" sotto i pacchetti.
- Pop Pack: ×2/×3… solo con più Pop Pack disponibili, senza limiti (anche in dev).

## v554 (PullTime)
- Pallino blu sull'icona Pokédollaro: stessa posizione in PokéBank, Pop Pack e Bustine.
- Con 0 Pop Pack, il contatore in PokéBank non apre la pagina e mostra un messaggio. I set bloccati nei Pop Pack sono gli stessi delle bustine normali.

## v553 (PullTime)
- PokéBank e Pop Pack: stessa struttura dell'Album (pastiglia con le icone + X in cerchio separato), stesse dimensioni e posizioni in entrambe le pagine; icona bustina Pop Pack grande come quella classica, pallini negli stessi punti; titolo PokéBank nero come Bustine/Pop Pack.

## v552 (PullTime)
- Pagina Pop Pack: clone della pagina Bustine ma intitolata "Pop Pack", con pastiglia [Pokédollari · contatore Pop Pack · X] come PokéBank (la X riporta a PokéBank) e senza tasto Missioni.

## v551 (PullTime)
- PokéBank: pulsanti in alto nella stessa pastiglia di vetro della home Bustine, insieme alla X (stesse dimensioni e stile); il titolo non viene più coperto e i pulsanti rispondono al tocco.
- Icona bustina del contatore Pop Pack con "POP" scritto in verticale al centro.
- Dopo la conversione carte: "2 carte → +2 Pokédollari".

## v550 (PullTime)
- **PokéBank** (ex Converti): pagina col solo convertitore carte -> Pokédollari. In alto a destra, prima della X: convertitore Pokédollari -> Pop Pack (pallino se hai 40+) e contatore Pop Pack.
- **Pop Pack**: ogni 40 Pokédollari = 1 Pop Pack (si ottiene in automatico appena si arriva a 40, con "Apri ora"; il resto resta come credito). 5 carte: 1 rara (holo con la probabilità normale del set), 2 non comuni, 2 comuni; niente energie, niente Lucky/God pack. Scegli il set come per le bustine, con fascia trasparente "POP PACK" sulla grafica.
- Contatori separati: i Pop Pack non toccano le bustine classiche (né i giorni/limiti), ma contano come bustine aperte per missioni e statistiche. "Giorno di paga" conta i Pop Pack ottenuti.
- Icone nella schermata Bustine: il Pokédollaro apre PokéBank, le due frecce aprono direttamente Scambi. Pagina Scambi: titolo "Scambi", senza tab Converti. Pokédollari già accumulati (40+) diventano subito Pop Pack aprendo PokéBank.
- Test: tests/pop_pack.js.

## v549 (PullTime)
- Riepilogo scambio concluso: la fascia in alto restava in parte scura (sfondo dell'animazione non ripristinato); ora prende il colore della schermata e, uscendo, quello originale.

## v548 (PullTime)
- **Animazione scambio**: il centro del bianco coincide col momento in cui le pile sono perfettamente sovrapposte al centro e girano (movimento simmetrico, giro, lampo, raggio e anelli sincronizzati).
- **Luce più pulita**: via i filtri di luminosità (bordi frastagliati, neri che restavano neri); ora un velo bianco sopra ogni carta, che copre anche i neri, con lampeggi morbidi.
- **Fascia in alto bianca** durante l'animazione: sfondo/theme-color scuro per tutta la durata, ripristinato dopo.
- **Ordine carte** (ventaglio prima di partire e riepilogo Hai dato/Hai ricevuto): holo, rare, non comuni, comuni, addestramento, energie; poi ordine di set e numero. La più rara è a sinistra in cima, le altre sotto verso destra.
- **Preferiti amico**: via la pastiglia vuota, la X torna nella sua posizione normale.
- **Pagina amico**: uscendo e rientrando gli scambi espansi tornano compressi.

## v547 + c41 (PullBinder)
- **Barra in basso**: dopo la visita ai preferiti di un amico la barra si spostava in basso (nascondevo i comandi con display:none, falsando il layout): ora i comandi si nascondono senza cambiare il layout.
- **Slider sempre presente**: anche con una sola pagina c'è il pallino e "Pagina 1 / 1" (PullTime e PullBinder). Bacheche già a posto ("Bacheca 1/1" + pallino).
- Preferiti amico: la X (come ovunque) esce e torna alla pagina dell'amico; via la freccia. Pagina amico: solo la X, che torna all'elenco amici.
- Album: targhetta Preferiti "Il tuo album con le tue carte preferite, visibili alla tua community." (PullTime).
- Animazione scambio: pile a ventaglio (prima carta in cima a destra, le altre sotto e a sinistra, centrate), poi si riuniscono dietro la prima al centro, si incontrano, si illuminano e si girano di nascosto nella luce, finendo girate verso il nuovo proprietario.
- "Vai all'album" dal riepilogo scambio: ora porta davvero alla scheda Album (restava la schermata Bustine).
- Test: tests/slider1.js; trade_ui aggiornato.

## v546 (PullTime)
- Scambi: via la Posta. Le proposte e gli scambi (da rispondere, in corso, conclusi) stanno ora nella pagina di ogni amico, sotto le statistiche; l'elenco amici mostra il numerino sull'amico con novità e li mette in cima. "Vedi i preferiti" e "Proponi uno scambio" sono fissi in fondo (la pagina scorre dietro).
- "Vai all'album" dal riepilogo bustine e dal riepilogo scambio: apre il primo set (da sinistra, in ordine di uscita) che ha carte nuove da aggiungere.
- Test: tests/pk_toalbum.js; trade_ui e trade_sim aggiornati.

## v545 (PullTime) — Scambi
- Riepilogo "Scambio concluso" come quello delle buste: pillola con **Vai all'album** + **Fatto** (l'album si apre sul set della prima carta nuova ricevuta).
- Animazione: carte sempre dritte (prima e dopo), più lenta (movimento 3 s), i due mazzi si incrociano di lato e restano tutti visibili; le carte di ogni mazzo sono sovrapposte in ventaglio ordinato con la carta principale (più rara) davanti, tutte visibili. Corretto un bug per cui il mazzo dell'altro compariva già in basso dall'inizio.
- Posta: tastini allineati (anche "Concludi", segnaposto del >); elenchi in ordine cronologico (più recente in cima); dopo Inviata/Ricevuta compare la data e l'ora al posto di "completato/rifiutata/...".
- Offri/Chiedi: via i pallini blu; due sezioni: Offri = "Mancanti per <amico>" / "Le ha già"; Chiedi = "Mancanti per te" / "Le hai già"; sempre divise per set.
- "Vedi i suoi preferiti": ora è il suo album Preferiti (stesse pagine), in sola lettura: si scorre, si aprono le carte, si torna alla Community con la freccia; niente menu, drag, ricerca, filtri, ordine, stili.
- Tolto "Scambio con codice" dalla Community.
- Test: tests/trade_ui.js (nuovo) e trade_sim.js.

## v544 (PullTime)
- Scambio lampo: nuovo suono 3A in stile vetro (soffio che scende), al posto dell'onda quadra. Ora tutti i suoni sono vetro/morbidi.
- Dev: **Simulatore scambi** (Scambia > Community, solo in Dev). Amici finti (Giulia, Marco), proposte in arrivo/inviate/accettate/rifiutate/scadute, Posta, "Vedi", annuncio e animazione 1/3/8 carte e "tutte nuove nel Pokédex". Nessuna rete, la collezione non cambia. Test: tests/trade_sim.js.

## v543 + c40 (PullBinder)
- Suoni vetro (scansione, moneta, scambio partenza/attesa/fanfara) resi identici alle versioni approvate: stesso inviluppo e stessa brillantezza (prima il soffio d'aria era troppo forte, la moneta più scura e la nota finale della fanfara più bassa). Volume sempre calibrato sugli attuali.

## v542 + c39 (PullBinder)
- Suoni in stile vetro (sinusoidi morbide, ottava leggera, soffio d'aria, note finali a campanella) al posto dell'onda quadra: scansione Pokédex e moneta in entrambe le app; scambio (partenza, attesa, fanfara) in PullTime. Melodie e tempi invariati, volume calibrato sugli attuali. Proposte in tools/suoni/proposte_v4/.

## c38 (PullBinder)
- Tolto l'anello blu di avanzamento dalle linguette degli album: restano solo il contorno oro e l'effetto a completamento.

## c37 (PullBinder)
- Album e regioni del Pokédex completati come in PullTime: contorno oro sulla linguetta, anello di avanzamento sulla linguetta selezionata, effetto (anello dorato, scintille, banner "Album completato" / "Pokédex completato", suono e tatto) una sola volta, flag salvato.

## v541 + c36 (PullBinder)
- Menu carta: "In arrivo" diventa "Segna come in arrivo"; pressione per il menu un po' più lunga (circa 1s in totale).
- Pokédex: non si blocca più arrivando da un album aperto (l'overflow veniva misurato con il pannello ancora nascosto).
- Bacheche: il pallino espanso in trascinamento è ora un elemento a livello di pagina (non più dentro il pannello), quindi non può essere ritagliato.

## v540 + c35 (PullBinder)
- Pressione lunga su una carta (anche PullBinder): a 0,35s la carta si solleva restando dov'è (ingrandita dal centro) e segue il dito; se non si muove il dito, a 0,8s compare il menu (con il dito ancora giù). Rilasciando prima non succede nulla. Corretto il "click fantasma" che a volte attivava "In arrivo" o aggiungeva uno slot vuoto: i fogli ignorano i tocchi nei primi 0,45s e subito dopo il rilascio.
- Bacheche: titolo e contatore "Bacheca n/x" ora hanno la stessa posizione in tutte le bacheche (calcolata sul riferimento della bacheca singola più alta); il contatore usa la stessa posizione del contatore pagine degli album.
- Bacheche: il pallino ingrandito in trascinamento non viene più tagliato in basso (cresce con width/height come nello slider degli album, non con scale).
- PullBinder: creazione bacheca senza scelta dell'album, selezione carte come in PullTime.

## c34 (PullBinder)
- Allineata a PullTime: ricerca live con barra nel footer (Album e Pokédex), chiusura con X / Invio a campo vuoto, ritorno alla stessa pagina.
- Pokédex: contatore totale come testo centrato allineato al titolo, divisori regione senza numero, ricerca solo sui Pokémon posseduti.
- Slider pagine a pallini con pallino tondo trascinabile, contatore pagina centrato, suono al cambio pagina.
- Bacheche riscritte: fino a 10, scelta carte con barra, schermo intero (X / esci), stili Vetro / Legno (tempietto 3D con ciliegi) / Museo, popup con elimina, swipe da bordo a bordo, contatore "Bacheca n/x", fascia nera in schermo intero.

## v539
- Legno: parete di fondo più stilizzata, ciliegi più piccoli e frequenti (motivo ripetuto), petali che cadono, onde seigaiha in basso.

## v538
- Legno: parete di fondo in stile giapponese antico (washi, rami di ciliegio in fiore, petali, sole rosso, onde seigaiha, filetto dorato); carte un po' più piccole per lasciarla vedere.
- Bacheche: contatore "Bacheca n/x" nella stessa posizione e stile del contatore pagine degli album; tolta la scritta "Crea una nuova bacheca" nella pagina del +.

## v537
- Legno: tetto a padiglione chiuso (4 falde, colmo, gronda) con pendenza corretta; inquadratura di default frontale; carte sospese a metà profondità davanti a una parete di fondo separata (niente più carte che spariscono ruotando).

## v536
- Pallini di scorrimento (album e bacheche) leggermente più distanziati; negli album il suono "pagina" anche quando si scorre/clicca sui pallini.
- Titolo bacheche: posizione fissa per tutte (singola/doppia/tripla), quella della singola.
- Bacheca "Legno": vero oggetto 3D CSS (pilastri, architrave, davanzale, basamento a gradini, tetto a due falde con timpani e gronda, fondo arretrato con reticolo e luce calda, vetro davanti), inclinazione di base per mostrare la profondità, meno alta.

## v535
- Bacheca "Legno": ora è un tempietto giapponese 3D in legno (tetto a pagoda con mensole, pilastri, basamento a gradini, fondo con reticolo kumiko) che ospita le carte, chiuso dal vetro. Centratura e schermo intero tengono conto di tetto e basamento.

## v534
- Bacheche: pallino ingrandito sopra ai vicini; spaziatura pallini uguale agli album (18px).
- Legno giapponese più profondo: teca a siparietto con bordo interno in rilievo (parallasse), ombre interne, chiusa dal vetro.
- Bustine: scorrimento continuo solo con gesto da margine a margine (velocità = velocità del dito); altrimenti una alla volta.
- Pokédex: tolto il numero accanto ai divisori delle regioni; contatore generale allineato alla base del titolo, stile dei divisori.

## v533
- Bustine: stesso suono "swipe" delle bacheche quando si scorre il carosello.
- Bacheche: pallino attivo si ingrandisce a vetro tondo mentre lo tieni premuto (come negli album).
- Pokédex: contatore generale come testo centrato, senza pastiglia.
- Bacheca "Neon" sostituita da "Legno" in stile giapponese (cornice in legno scuro, fondo hinoki).

## v532
- Bacheche: swipe orizzontale ovunque sullo schermo cambia bacheca.
- Stile "Quadro" sostituito da "Neon" (cornice luminosa a gradiente, fondo scuro a griglia).
- Pokédollari: pallino blu quando c'è abbastanza per una bustina.
- Carta missione: glow con angoli arrotondati (niente angoli netti durante la luce).
- Ricerca: campo vuoto chiuso anche quando la tastiera si chiude (Fine/Cerca) senza Invio.
- Pokédex: pastiglia contatore alta 44px e allineata a filtro/cerca.

## v531
- Slider album: pallino espanso ora tondo; contatore pagina centrato tra pallini e pagine.
- Bacheche: popup uniforme (X, elimina bacheca in modifica, aperto subito dal tasto ⋯); via descrizione sotto titolo; bacheca al centro schermo, titolo centrato tra "Bacheche" e cornice, pallini alla stessa altezza degli album.
- Schermo intero: aggiunta X (torna al menu album) oltre al tasto esci.
- Stile "Legno" → "Quadro": cornice nera sottile, passepartout bianco, senza targhetta.
- Ricerca: Invio con campo vuoto chiude la ricerca.

## v530
- Slider a pallini: pallino selezionato più piccolo (come nelle bacheche); tenendo premuto o toccando un altro pallino diventa una pillola «liquid glass» come il vecchio puntatore.
- Bacheche a schermo intero: fascia in alto nera (barra di stato e sfondo). LED del Museo fermi e più nitidi. Vera prospettiva (distorsione prospettica) quando la bacheca ruota.
- Fix: le bacheche oltre la terza non venivano ricaricate alla riapertura dell'app (e venivano perse al salvataggio); ora fino a 10.
- Inserimento carte: le carte da trascinare sono centrate in verticale tra titolo e pagina.

## v529
- Promo: Mew Antico ora è l'ultima carta dell'album Promo (i numeri delle tasche e delle carte coincidono). Le carte promo ottenute da missione entrano nella sequenza «Trascina ogni carta nel suo spazio» come le altre carte nuove.
- Inserimento carte: il numero della tasca è un pallino sulla carta (stesso stile e posizione delle tasche) invece del testo sotto; carte leggermente più grandi.
- Pulsante «Auto»: testo e simbolo senza ombra.

## v528
- Bacheche: in alto 3 puntini, schermo intero e x; testi centrati sotto, tolto «scorri qui…». Schermo intero con sfondo nero, bacheca alla massima grandezza possibile (si riadatta se giri il telefono), non ruotabile, con la luce in movimento.
- Bacheca Vetro: solo vetro (niente nero). Bacheca Museo: LED sui bordi interni che illuminano verso l'interno. Più prospettiva 3D nel movimento.
- Prova: slider degli album a pallini (pallino nero grande = pagina, si trascina per scorrere velocemente; si stringono se sono tanti); stessi pallini trascinabili anche nelle bacheche. Contatore pagina invariato.

## v527
- Bacheche, scelta carte: barra «Scegli la carta» / «Scegli le carte n/m» con Annulla e Conferma. Si selezionano tutte le carte (1, 2 o 3) con contorno blu (riclic = deseleziona), niente messaggio di conferma per ogni carta; Conferma attiva già con una sola carta. La x in alto a destra equivale ad Annulla e riporta alla bacheca.

## v526
- Pokédex/Album: durante la ricerca la pagina non rimbalza più sotto il dito (niente tremolio né cursore che sale e scende) quando i risultati non bastano per scorrere.
- Album: il testo cercato compare al posto del nome del set (non più accanto al contatore di pagina).

## v525
- Ricerca: la pillola in alto diventa la casella di ricerca (stesso stile, stessa dimensione in Album e Pokédex, dopo il titolo), la x tonda a destra chiude la ricerca. Durante la ricerca i set/regioni restano ma grigi e non selezionabili, il nome del set e il contatore del Pokédex spariscono senza spostare nulla.
- Fix: le pagine dell'album non si muovono più durante la ricerca (lo spazio del nome del set resta riservato).
- Pokédex: la ricerca non mostra più i Pokémon non registrati; con pochi risultati la lista non è più scrollabile (niente tremolio).
- Barra del menu: dopo la ricerca ricontrollo posizione e area sicura; se la misura è errata riuso l'ultima valida.

## v524
- Ricerca: barra live al posto dei set (tastiera sotto, risultati a ogni lettera, x per chiudere); funziona anche nel Pokédex. Uscendo si torna alla stessa pagina dell'album, la pagina non scorre.
- Ricerca: le promo non ancora sbloccate dalle missioni non compaiono più nei risultati (in App).
- Messaggio «Scegli la carta per…» nello stile dei toast, con pulsante Annulla.
- Bacheche: movimento identico alla carta aperta (stessa sensibilità, rotazione limitata, ritorno morbido), luce che segue, vetro sopra più marcato e uniforme tra Vetro/Legno/Museo.
- Bacheche con iPhone orizzontale: schermo intero.

## v523
- Fix: i contatori delle missioni sui set non ancora pubblicati (Neo, Unown) ora mostrano il totale reale anche in App, senza progressi falsi.

## v522
- Android: tasto/gesto Indietro chiude popup e schermate (poi torna ad Album, poi «Premi ancora per uscire»); colore barra di stato che segue il tema; blocco del menu su pressione lunga; test in emulazione Pixel 7 e 360x640 senza errori né overflow.

## v521
- Missioni 41 «Arena degli eroi» e 42 «Torre delle sfide»: ora 5 carte Pokémon per ciascun capopalestra (obiettivo 20), contano solo le carte Pokémon (niente Allenatore/Energia). Aggiornato anche il documento «Missioni promo PullTime».
- Pokédex: le miniature delle alternative della stessa carta mostrano solo i set giocabili (set bloccati o non pubblicati restano nascosti finché non si sbloccano).
- Fix: cambiando carta in modalità aperta (da una promo a un'altra carta) l'alone promo non compare più per un istante sulla carta nuova; i timer dell'alone della carta precedente vengono annullati.

## v520
- Pop-up di sblocco: «Più tardi» al posto di «Non ora»; bustine e carte misteriose sovrapposte a ventaglio ma allineate (solo le esterne inclinate), stessa grandezza e spaziatura nei due pop-up; titolo «Missioni sbloccate!» e testo «X nuove missioni ti aspettano».
- Rivelazione carta missione: il fascio di luce dietro continua a ruotare finché non giri la carta; la carta ruota nel verso del dito; angoli arrotondati anche durante e dopo il giro (raggio circolare + clip Safari).

## v519
- Pagine Offri/Chiedi della proposta di scambio: titolo «Doppie totali» in cima con il numero; i set singoli senza numero.

## v518
- Converti: in cima il titolo «Doppie totali» con numero carte e valore in Pokédollari; i set singoli non mostrano più numero e valore.

## v517
- Album Promo: i salvataggi vecchi ora si completano con tutte le 55 carte (mancavano Promo 50–54); le carte di prova (Dev) vanno sempre in fondo; Mew antico resta primo. Dati conservati.
- Missioni a fasi per giocatore (App): la fase 2 appare solo quando il giocatore sblocca Rocket+Gym (80% di Base/Jungle/Fossil), la fase 3 quando sblocca i primi Neo. Lo sblocco resta registrato (sincronizzato con carddex_ms.ul).
- Due pop-up separati allo sblocco: 1) «Nuovi set sbloccati!» con le bustine in miniatura [Vai alle bustine / Non ora / X]; 2) «Nuove missioni sbloccate!» con 3 carte misteriose [Vai alle missioni / Non ora / X]. Si mostrano una volta sola; aspettano se c'è un'apertura in corso.
- Dev: tutte le missioni e promo sempre visibili; due bottoni in fondo alle Missioni per provare i pop-up (Rocket+Gym, Neo).

## v516
- Uscite a fasi in App: elenco `REL_ON` dei set pubblicati (ora Base, Jungle, Fossil, Rocket, Gym). Neo e Hoenn spariscono da album, bustine, Pokédex (tab Johto/Hoenn, totale) e statistiche finché non vengono aggiunti; in Dev resta tutto aperto. Dati salvati intatti.
- Fasi delle missioni promo automatiche: fase 1 = base/Jungle/Fossil, fase 2 = con Rocket e Gym, fase 3 = con i primi Neo (Neo Genesis).
- Sblocchi a catena all'80%: Rocket/Gym ← base; Neo Genesis+Discovery ← Rocket/Gym; Neo Revelation+Destiny ← Neo 1; Hoenn in due gruppi (Rubino/Tempesta di Sabbia, poi Drago/Leggende/Deoxys).

## v515
- Album Promo completo: 55 carte (Mew antico + Promo 1–54), aggiunte Promo 54 (Articuno, Moltres e Zapdos, jumbo con la tua immagine) e missione 54 riattivata.

## v514
- Effetto luce promo: ora su TUTTE le carte promo (holo e non holo), anche nella rivelazione da missione.
- Alone uniforme: tolta l ombra nera che la carta proiettava sotto (12px in giù) e che deformava l alone in basso in un ovale; finché l effetto è attivo la luce ha la stessa forma su tutti i lati.

## v513
- Promo holo: la luce si vede anche col retro della carta (alone esterno + chiarore del bordo interno sul retro); tolto l alone largo sfasato; il respiro ora usa solo opacità/transform (compositor) e non più box-shadow animata, quindi è fluido e non va a scatti.

## v512
- Promo holo: il contorno di luce resta vivo: dopo il massimo iniziale respira lentamente tra massimo e minimo (ciclo di circa 5 s), con un secondo alone più largo dietro la carta sfasato e un chiarore interno sul bordo.

## v511
- Promo holo: la cornice diventa un "led" nascosto dietro il contorno della carta: si vede solo la luce che si irradia dai bordi (alone esterno + leggero chiarore sul bordo interno), niente linea; resta come bagliore tenue.

## v510
- Bustine: il tic del carosello non suona più cambiando set o tornando alla prima bustina da codice, solo quando muovi tu le bustine.

## v509
- Missioni da riscattare: in cima la più nuova, in fondo la più vecchia.
- Carte promo holo: all apertura (carta aperta ovunque e rivelazione da missione) cornice dorata che si accende e resta come filo sottile, più una seconda scia di luce dorata dopo quella già esistente. Solo promo holo.

## v508
- Missioni: quelle completate e da riscattare salgono in cima, dalla più vecchia alla più recente (si salva il momento in cui diventano pronte).

## v507
- Conversione: una bustina costa 40 Pokédollari (prima 20; costante PKCOST). Missione "Giorno di paga": 5 bustine invece di 3; "Piccolo sgraffignatore": 200 Pokédollari invece di 60.

## v506
- Converti: accanto al numero di doppie di ogni set, tra parentesi, il valore complessivo in Pokédollari con la monetina attaccata al numero e della sua stessa altezza.

## v505
- Tic bustine: scelta la variante C (bolla, nota che scende).

## v504
- Tic bustine: suono nello stile dei suoni v2 (triangolo morbido + ottava, pentatonica) e nessun limite artificiale di velocità: un tic per ogni bustina che passa, quindi segue la velocità del dito. Varianti A/B/C in PKTICK (tools/suoni/gen_tick.py).

## v503
- Missioni: bordino blu sulle missioni da riscattare.
- Rivelazione carta segreta: tolto il primo "bip"; la carta continua a tremare a serie con pause finché non la giri col dito (scritta guida); un tap non salta più la rivelazione.
- Rivelazione: sfondo del velo opaco (la pagina Missioni non traspare più) e fascia alta che sfuma dal nero al colore della carta in sincrono con la dissolvenza.
- Pop-up "Missione completata": la sagoma della carta misteriosa ha di nuovo gli angoli corretti.
- Collezionista e L’incantesimo degli Unown: il contatore mostra il set più avanzato ("Base · 30 / 102").
- Community: tu compari in cima ai Membri con "(Tu)" in grigio, non espandibile.
- Bustine: tic sonoro girando il carosello (prova, variante A; B e C pronte in PKTICK).

## v502
- Lucky Pack: sfondo argento più brillante (centro bianco, bordi argento chiaro) e fascia alta in tinta, stesso colore usato da meta/html.

## v501
- Su iPhone aprendo una bustina compariva il toast "Errore (promessa): Decoding failed": Safari restituisce una promessa anche da decodeAudioData con callback e, quando il verso OGG non si decodifica, la promessa non gestita finiva nel gestore globale degli errori. Ora la promessa è gestita (il fallback MP3 funzionava già).

## v500
- Fascia alta durante il reveal missione con le bustine visibili sotto: ora segue l'overlay anche su html (iOS segue html, non la meta) e torna chiara all'uscita. Test msreveal_band controlla anche html. Riga di debug Dev spostata per essere leggibile.

## v499
- Fascia alta: chiudendo una carta aperta da Missioni (con le bustine visibili sotto) lo sfondo di html restava del colore della carta (striscia rossa su Missioni) mentre la meta tornava chiara. Ora il ramo bustine riallinea anche html con pkTheme, come le altre chiusure. Test tests/card_close_band.js.

## v498
- Fascia alta durante l'animazione di riscatto missione: ora diventa scura insieme all'overlay (a metà dissolvenza) e torna chiara all'uscita, con la logica centrale topRefresh. Nessuna transizione CSS su html. Nuovo test tests/msreveal_band.js.

## v497
- Barra in basso su Bustine: quando si apre la scheda l'allineamento viene rieseguito (subito e dopo 350 ms). Con la v496 il valore era già giusto (20 px) ma la barra restava 8 px sotto lo schermo perché nessuno lo riapplicava alla scheda.

## v496
- Barra in basso nella scheda Bustine: la posizione non si calcola più misurando la barra mentre è già nella scheda (rimaneva ferma 8 px sotto lo schermo); usa l'ultima misura buona presa dalle altre schede (salvata anche per il primo avvio). Misure lette dal simulatore: Account `nvB20`, Bustine `nvB-8`. Fascia in alto non toccata.

## v495
- Solo Dev: riga di diagnostica minuscola in basso a sinistra (versione e misure della barra in basso) per trovare la causa della barra che scende. Nessuna modifica per App.

## v493
- Solo Dev: nuova missione di prova 3 con Charizard holo del Set Base (carta segreta). Si completa toccando 3 volte la scheda Pokédex da qualsiasi schermata: compare il pop-up «Missione completata» con numerino blu su Missioni e pallino blu su Bustine; si riscatta con l'animazione della carta segreta

## v492 (PullTime)
- Numerino del tasto Missioni ora blu come tutti gli altri indicatori. Fasi 2 e 3 delle missioni visibili solo in Dev (test tests/missions_promo.js).

## v491 (PullTime)
- Missioni promo: 55 missioni (carte promo 0–54), tutte segrete (carta sigillata, nessuna anteprima), pubblicate a fasi: per ora solo la Fase 1 (19 missioni), ordinate per fase e numero di carta. Le 5 missioni già esistenti sono state rinominate e mantengono il progresso.
- Nuove promo 50–53 (Celebi, Rapidash, Ho-Oh, Suicune). La 54 (carta jumbo) è pronta ma disattivata finché non c'è l'immagine.
- Avviso «Missione completata!» con «Vai alla missione» (apre Missioni e inquadra la missione al centro, con lampeggio), numerino rosso sul tasto Missioni e pallino blu su Bustine.
- Contatori nuovi: scambi (anche storico dal cloud), serie di bustine senza holo, giorni in cui si apre il gioco, compleanno.
- Compleanno: si sceglie alla creazione dell'account e non si cambia più (gli account esistenti lo impostano una volta dalla scheda Account).
- Test tests/missions_promo.js; i test che creano un account ora scelgono anche il compleanno.

## v490 (PullTime)
- Il tasto «Missioni» spariva quando non c'erano bustine da aprire (schermata «Nuove bustine tra…»): ora resta sempre visibile e cliccabile. Test tests/pkms_none.js (fallisce senza la correzione).

## c33 (PullBinder)
- Passando da una carta aperta all'altra la fascia in alto ora segue il colore dello sfondo di ogni carta (restava quello della prima): mancava l'osservatore del visualizzatore. Test tests/bn_top.js (fallisce senza la correzione).

## c32 (PullBinder)
- Suono della barra luminosa nel Pokédex: mancava una funzione audio (sxC) nel codice di PullBinder, per questo restava muto. Ora c'è.

## c31 (PullBinder)
- Lampo di luce della carta inserita che esce dalla pagina in tutte le direzioni; audio sbloccato a ogni tocco (suoni del Pokédex); se tolgo una carta dal raccoglitore sparisce anche il numerino sul Pokédex (se non ci sono altre carte di quel Pokémon).

## v489 (PullTime)
- Lampo di luce della carta inserita: ora esce dalla pagina del raccoglitore in tutte le direzioni (prima in basso/in alto si fermava al bordo della pagina). Audio: sblocco a ogni tocco, così i suoni non restano muti.

## v488 (PullTime)
- Tasto Auto: toccando lo schermo durante l'Auto (c'è l'icona di salto) tutte le carte rimaste entrano subito e si inquadra la pagina dell'ultima carta inserita. Test tests/aqskip.js.

## c30 (PullBinder)
- Carta inserita col doppio tocco: luce dorata dietro, riflesso e suonino come in PullTime (al posto del vecchio suono). Se è un Pokémon nuovo per il Pokédex compare il numerino sull'icona Pokédex; al tocco partono le stesse animazioni di PullTime (barra di luce gialla che scopre il Pokémon, salto con tocco, ecc.). Nel trascinamento/riordino delle carte il cambio pagina dal bordo usa l'animazione della pagina che gira. Test tests/bn_new.js.

## v487 (PullTime)
- Bug Album → Pokédex: a volte nella barra del Pokédex comparivano le icone dei set finché non si cambiava pagina. Causa: un aggiornamento ritardato della barra dell'album sovrascriveva quella del Pokédex; ora nel Pokédex la barra resta sempre quella del Pokédex.

## v486 (PullTime)
- Movimenti automatici (tocco sulla carta e tasto Auto) un po' più lenti: volo 0,95 s e pausa più lunga tra una carta e l'altra.

## v485 (PullTime)
- Il messaggio «Trascina ogni carta nel suo spazio» compare sempre, ad ogni primo accesso all'album dopo aver ottenuto carte (tolto il limite di 5 volte).

## v484 (PullTime)
- Carte nuove: il cambio pagina durante il trascinamento (bordo schermo) e nel riordino usa l'animazione della pagina che gira; tasto Auto dopo l'ultima miniatura (al massimo a destra) e fa volare le carte dalle miniature alla tasca una ad una, poi tornano le grafiche normali; sotto le miniature solo «n.X»; anello della tasca giallo; barra di luce del Pokédex gialla.

## v483 (PullTime)
- Album, carte nuove: etichetta «n.X · p.Y» su una riga; numerini delle tasche tondi in basso a destra (come gli altri simboli); la miniatura che torna al posto non scatta più (dissolvenza incrociata); il messaggio «Trascina ogni carta…» resta finché non inizi a trascinare o toccare una carta; «Metti tutte» diventa il tasto «Auto» (icona di salto animazione, sovrapposto al mazzetto: le carte gli scorrono dietro); la tasca di destinazione ora ha un anello luminoso pulsante vero (prima l'ombra era coperta da una regola della tavolozza).

## v482 (PullTime)
- Album, carte nuove: etichetta sotto le carte «n.2 · p.1» (numero e pagina, senza totale); la carta si trascina tenendo il dito al centro del bordo inferiore (non nasconde la carta); appena la afferri la sua tasca pulsa lentamente di luce. Test: tests/aqguide.js.

## v481 (PullTime)
- Album, carte nuove: toccando una carta del mazzetto va da sola nella sua tasca (l'album gira alla pagina giusta, poi la carta vola dentro con gli stessi effetti). Sotto ogni carta anche il numero di pagina («4/102 · p.1»).
- Suggerimento: entrando nella modalità compare «Trascina ogni carta nel suo spazio / oppure toccala: va da sola» con freccia animata, e la prima carta fa un saltello verso il basso finché non la tocchi. Si vede le prime 5 volte, poi non più. Test: tests/aqtap.js, aqhint.js.

## v480 (PullTime)
- Album, carte nuove da trascinare: mazzetto centrato tra titolo e pagine (numero dello slot sotto ogni carta); numerino anche sulle carte/tasche dell'album in questa modalità, e niente altri simboli (holo, preferiti, note, copie) finché finisci; poi tutto torna normale.
- Carta afferrabile subito in qualsiasi direzione (se il mazzetto scorre, il trascinamento orizzontale lo scorre).
- Atterraggio nello slot più lento (0,42 s) e preciso: tolto il «saltino» in giù (la carta in volo era sfalsata di 14 px per l'ancoraggio del corpo).
- «Metti tutte» in forma di pillola come gli altri pulsanti; sfumatura ai bordi del mazzetto quando continua (niente più ultima carta tagliata a metà).

## v479 (PullTime)
- Album: le carte nuove le metti tu. Toccando il pallino del set, al posto di set e strumenti compare in alto il mazzetto delle carte nuove (nell'ordine dell'album, con il numero dello slot). Tieni premuta o trascina una carta: suono di scivolamento come prima; ogni carta entra solo nel suo spazio (si illumina quando ne tocchi anche solo un pezzo). Rilasciandola dentro prende posto con luce, riflesso e campanello come prima; fuori, torna al mazzetto. Ai bordi dello schermo la pagina si gira. «Metti tutte» avvia l'animazione automatica di prima (saltabile con un tocco). Finite le carte tornano set e strumenti. Test: tests/aqdrag.js, aqdrag2.js.

## v478 (PullTime)
- Pokédex: suono della scansione in stile Pokédex/Game Boy (bip 8-bit crescenti) e barra luminosa più lenta (1,35 s).

## v477 (PullTime)
- Pokédex: le carte nuove non entrano più in tasca ma si rivelano con una scansione: una barra di luce scende sulla carta nascosta e la scopre dall'alto verso il basso. Nuovo suono «scan» (sweep crescente) e poi campanello e luce finale come prima. Il salto con tocco funziona come sempre. L'album resta invariato.

## v476 (PullTime) / c29 (PullBinder)
- Barra in alto: tolto `html{position:fixed;height:var(--vh)}` introdotto in v461 (ancoraggio barra), che impediva a iOS di colorare la barra di stato come carta/bustina. Geometria identica a v460.

## v475 (PullTime) / c28 (PullBinder)
- Barra/fascia in alto: tolta la fascia fissa di v473 (compariva bianca) e ripristinata la geometria di v463 (altezza del corpo e sincronizzazione altezza di v464 rimosse), che funzionava bene.

## v474 (PullTime) / c27 (PullBinder)
- Colore pagine: nuovo ordine e nomi (Trasparente scuro/chiaro, Nero, Bianco, Verde, Rosso, Blu, Giallo, Notte, Chiaro, Argento, Oro, Rubino, Zaffiro, Smeraldo, Pokémon).
- Nuove: Argento (metallo grigio) e Pokémon (sfumatura rosso-viola-blu con Poké Ball).

## v473 (PullTime)
- Posta: segnalini e tasti delle righe (Vedi, Concludi, in attesa, completato…) tutti 96×36; sotto il nome «3 carte · scade tra 23 h 4 min»; «Vedi» diventa solo contorno quando la proposta è aperta (così risalta Accetta).
- «Scambi completati» → «Scambi conclusi». In Scambia: «Scegli un amico».
- Pallini e contatori sempre blu (mai rossi).
- Striscia in alto: aggiunta una fascia fissa di 14px che ha sempre il colore della pagina (per iOS, nella carta aperta).

## v472 (PullTime)
- Notifiche spostate in Impostazioni › Preferenze, in cima sopra «Effetti sonori», con lo stesso interruttore.

## v471 (PullTime)
- Notifiche push (iPhone con l'app in Home): proposta di scambio ricevuta, scambio accettato o rifiutato, nuova richiesta di ingresso (all'admin), nuovo membro nella community, nuove bustine a mezzanotte (ora italiana). Si attivano da Account › Notifiche.
- Servono carddex-supabase-5.sql e la funzione supabase/push-function.ts (istruzioni nel README).

## v470 (PullTime)
- Posta: «Da rispondere» ha il segnalino «Vedi» (si apre la proposta e si accetta); il vecchio «Vedi» dello scambio accettato dall'altro ora è «Concludi».
- Rifiutate, annullate e scadute stanno in «Scambi completati» con segnalino grigio («rifiutata», «annullata», «scaduta»). Niente più «Chiuse».

## v469 (PullTime)
- Scambio: le carte di un set non ancora sbloccato (da te o dall'amico) restano visibili ma ingrigite e non selezionabili, con un avviso al tocco. Ogni profilo pubblica l'elenco dei set bloccati.
- Posta: «Scambi in corso» (con «in attesa» o «Vedi»), «Scambi completati» (con «completato»); rifiutate, annullate e scadute restano in «Chiuse».

## v468 (PullTime)
- Icona sotto il tuo nome: ora c'è scritto «Community».
- Info (i) dello scambio: punto 1 «Scegli un amico della community», punto 2 con «offri / chiedi».
- Posta: le proposte in attesa hanno il segnalino «in attesa» (contorno blu), stesso formato degli altri; quando l'altro accetta compare «Vedi» in blu pieno.

## v467 (PullTime)
- Community (al posto di Amici): chi usa l'app deve far parte della community. Senza account compare una porta d'ingresso (nome + «Chiedi di entrare»); finché l'admin non approva, resta «In attesa». Il codice di accesso va salvato subito.
- L'admin vede le richieste in Account › Community (pallino blu sull'icona) e può Accettare o Rifiutare; può anche rimuovere un membro. I membri approvati sono amici fra loro in automatico: niente più codici amico.
- Serve eseguire carddex-supabase-4.sql in Supabase (dopo il 3). Chi c'è già diventa membro; il primo profilo creato è l'admin.

## v466 (PullTime)
- Scambio: «Tu dai» diventa «Offri» (offri / chiedi), testi aggiornati.
- Pallini blu: compaiono subito sulle icone (Bustine, Converti/Scambia, Account) senza dover entrare in Scambia, e restano dopo i cambi di pagina.
- Scambio concluso: le etichette Nuova / Pokédex sulle carte ricevute usano lo stesso stile delle altre e stanno sul bordo alto della carta.

## v465 (PullTime)
- Animazioni di ingresso delle carte nelle tasche (Album e Pokédex): si possono saltare toccando in un punto qualsiasi dello schermo. Le carte restano tutte inserite e si arriva subito alla pagina (Album) o alla posizione (Pokédex) dell'ultima inserita, senza altre animazioni. Durante l'animazione compare in basso a destra l'icona «salta».

## v464 (PullTime) · c26 (PullBinder)
- Barra in basso (causa trovata dal video): il corpo dell'app è ancorato al fondo della finestra di iOS, che a volte risulta più alta dello schermo (barra tagliata sotto). Ora l'altezza è fissata a quella realmente visibile (minimo tra finestra, viewport visivo e schermo) e ricontrollata a ogni cambio di schermata, tocco e ogni secondo.

## v463 (PullTime)
- Alone luminoso quando la carta entra nella tasca (album e Pokédex): non più un ovale ma una forma a carta, stessa dimensione.
- Scambi: notifiche rapide (controllo ogni 4 secondi, a ogni ritorno nell'app e quando torna la rete). Pallino su Bustine nel menu, su Converti/Scambia in Bustine e in Posta, sia per una proposta ricevuta sia per una accettata dall'altro.
- Lo scambio accettato dall'altro non viene più applicato da solo: compare in Posta con «Vedi». Solo premendo Vedi parte l'animazione, le carte entrano e compaiono i numerini in album e Pokédex.
- Animazione scambio molto più spettacolare: raggi di luce rotanti, pile che lampeggiano in bianco come l'evoluzione, anelli d'urto, flash, scintille, scossa dello schermo e bagliore finale.
- Suoni 8-bit (onda quadra stile Game Boy): jingle di avvio, arpeggio ascendente tipo evoluzione, esplosione e fanfara finale.

## v462 (PullTime) · c25 (PullBinder)
- Colori pagina nuovi: tolta la texture a quadratini (la sfumatura veniva ripetuta a tessere da 6 px); ora sono lisci con la sfumatura, come nei vecchi Preferiti.
- Palette colori: sotto i cerchi compare il nome del colore selezionato (stile «Colore pagine»), sopra Fine.
- PullTime · Scambio con amico: i tre riquadri rarità sono bianchi (vetro) come la barra; verde/arancio solo come bordo.
- Barra in basso: l'altezza della pagina viene allineata di continuo alla finestra visibile (visualViewport) e l'area sicura inferiore è memorizzata, così non resta più "scesa" dopo i cambi di schermata.

## v461 (PullTime) · c24 (PullBinder)
- Colori pagina Notte, Oceano, Bosco, Rubino, Oro, Chiaro: tornati identici a quelli dei vecchi Preferiti (sfumatura 160°, stessi colori, bordo sottile, nessun puntinato).
- Preferiti: il tasto cerca è tornato e cerca solo tra i preferiti (stesse modalità dell'album).
- Barra in basso: la pagina è ora ancorata alla finestra (non può più scivolare/cadere su iPhone).
- Linea blu del drag: centrata esattamente sulla carta anche quando la pagina ha uno scostamento.
- PullTime · Scambia: ripristinato il testo con la (i) e il popup «Come funziona», aggiornato al nuovo flusso amici.
- PullTime · Scambio con amico: via il titolone, «Tu dai / Chiedi» all'altezza della X come in Converti; carte che scorrono sotto riepilogo e barra con dissolvenza.

## v460 (PullTime) · c23 (PullBinder)
- CORREZIONE GRAVE: nella v459 i Preferiti usavano la stessa chiave interna dei Fossil («gF») e salvando cancellavano i dati dell'album Fossil dal telefono (e dal cloud). Ora i Preferiti hanno una chiave tutta loro. Se il cloud ha una versione precedente con carte Fossil, all'avvio vengono ripristinate in automatico (una volta sola); altrimenti si può usare Account › Cronologia e salvataggio.
- Nuovo test «smoke» che apre ogni set/album, Pokédex, Bacheche e Preferiti in entrambe le app e controlla gli errori; test Fossil dedicato.
- Icona Amici in Account: ora dentro un cerchio con lo stesso spessore (3 px) del bordo del riquadro e dei cerchi delle statistiche.

## v459 (PullTime) · c22 (PullBinder)
- Preferiti rifatto con il motore vero dell'album: pagine, tasche, sfoglio, drag delle carte (identico), titolo «Preferiti», ordine Numero/Pokédex/Personalizzato, nessun tab dei set e niente filtro/ricerca. L'ordine personalizzato e gli slot vuoti si ricordano; nessuna copia delle carte viene salvata. Nuova voce nella pagina Album con il cuore (stesse misure e spessori delle altre icone).
- Colore pagine: aggiunti Notte, Oceano, Bosco, Rubino, Oro, Chiaro dopo quelli esistenti.
- Carta preferita nell'album: cuoricino in un cerchio, stessa dimensione del simbolo holo.
- Dalla pagina Bacheche o Preferiti, toccando Album nel menu in basso si torna alla scelta della modalità.
- PullTime, Account: icona Amici con il nuovo disegno e spessore uguale al bordo del riquadro utente e ai cerchi delle statistiche.
- PullTime, Scambia: doppio selettore e X nelle stesse posizioni di Converti.
- PullTime, Posta: ogni proposta (ricevuta, inviata, chiusa) è chiusa di default; toccandola si espande e mostra le carte (nelle completate: cosa hai dato e ricevuto).
- PullTime, animazione di scambio: quando accetti, o quando chi ha proposto tocca «Vedi», i due mazzetti (rara in cima) partono uno dal basso e uno dall'alto, si incrociano in un fascio di luce e arrivano dall'altra parte girati nel verso giusto; poi il riepilogo con carte date/ricevute e i pallini nuovi in album e Pokédex. Tocca per saltare.

## v458 (PullTime) · c21 (PullBinder)
- Nuovo album «Preferiti» (icona cuore nel cerchio) nella pagina Album, tra Album e Bacheche: pagine da 9 carte con solo le carte preferite; se ne aggiungi altre nasce una nuova pagina (scorri di lato). Tieni premuta una carta e trascinala per cambiare ordine (anche tra pagine, portandola al bordo); menu ⋯ per scegliere lo sfondo (Notte, Oceano, Bosco, Rubino, Oro, Chiaro) e ripristinare l'ordine. Ordine e sfondo entrano nel backup. Tocca una carta per ingrandirla.
- Amici (solo PullTime): «Vedi i suoi preferiti» mostra solo i preferiti dell'amico (pallino blu sulle carte che non hai). I preferiti vengono pubblicati insieme alla collezione.

## v457 (PullTime)
- Pagine Amici/Scambia: titolo grande a sinistra come Bustine/Pokédex; bottoni «Copia» e «Aggiungi» della stessa larghezza.
- Icona Amici sostituita (persona con «+» dentro un cerchio, il corpo tocca il cerchio come l'icona Account, stessi spessori); icona Posta nuova.
- Scambia: in alto il doppio selettore Converti|Scambia come in Converti (al posto del titolo).
- Pagina amico: prima i suoi dati (scoperte, doppie), poi «Doppie di X che mancano a te» / «Tue doppie che mancano a X» in lista, niente più tastoni coi numeri giganti.

## v456 (PullTime)
- Account: «Gestione amici» tolta dalle righe; nel riquadro utente c'è l'icona «Amici» (cuore con stretta di mano, disegnata da me) allineata al cerchio «Set completati». Pallino blu sull'icona e sull'icona Account del menu quando arriva una richiesta di amicizia.
- Amici e Scambia ora sono pagine a tutta pagina come Converti: fondo pieno (fascia in alto dello stesso colore), freccia indietro a sinistra e X a destra stesse misure/posizioni delle altre pagine. Codice, campo «Aggiungi» e righe amico hanno stessa altezza, bottoni e testi; toccando un amico si apre la stessa pagina amico di Scambia.
- Pagina amico: «Mancano a te» (evidenziato) e «Mancano a lui» grandi in alto, carte scoperte/doppie in piccolo, poi i bottoni.
- Proposta: tolto il testo piccolo nei tre riquadri e la frase lunga; in basso una barra come il resto dell'app con un breve stato e «Invia».
- Posta rifatta: schede per proposta con carte offerte/richieste, sezioni «Da rispondere», «In attesa», «Chiuse» e stato vuoto.
- Ricevuta dello scambio: la coda delle conferme ora si salva sul telefono (prima, se l'app veniva chiusa prima di mostrarla, andava persa) e compare anche un avviso «Scambio con … completato!».

## v455 (PullTime)
- Scambi, rarità: le energie contano come comuni; le rare olografiche contano come rare (la differenza resta solo nel simbolino: stella + secondo cerchio con l'icona holo degli album). Solo tre rarità: comuni, non comuni, rare.
- Schermata scambio: la tabella è diventata tre riquadri (Comuni / Non comuni / Rare) con «Dai · Chiedi» e disponibilità tue e dell'amico, spostati in fondo come riepilogo, sopra il messaggio e il tasto Invia.

## v454 (PullTime)
- Pallino blu sull'icona Converti/Scambia e sull'icona Bustine del menu in basso quando c'è una richiesta di amicizia o una proposta in arrivo. Controllo novità ogni 40 s (e quando riapri l'app).
- Gestione amici in Impostazioni › Account › «Gestione amici»: tuo codice, aggiungi amico, richieste, elenco con «Rimuovi», richieste inviate. Il tasto Scambia ora apre solo: Posta, richieste in arrivo, lista amici (tocchi un amico e parte lo scambio) e «Scambio con codice».
- Pagina amico più sintetica: carte scoperte, doppie, quante ne mancano a te e quante mancano a lui; poi Proponi uno scambio / Vedi la sua collezione / Rimuovi amico.
- Schermata scambio a tutto schermo, in stile Converti: set separati, carte a file di 3, simbolo di rarità e contatori −/+. Tabella per rarità con scelte/disponibili (tue e dell'amico), messaggio che dice quante carte di quale rarità puoi ancora chiedere, pallino blu sulle carte nuove per l'altro. Si può chiedere solo la stessa quantità per rarità di quella che dai.
- Scambio concluso: schermata con animazione (le tue carte escono, quelle ricevute arrivano) con le etichette NUOVA / POKÉDEX; le carte nuove entrano nelle code di album e Pokédex (pallini e animazioni di ingresso come per le bustine). Vale sia per chi accetta sia per chi ha proposto (appena riapre l'app).
- Corretto un possibile doppio codice amico creato all'avvio (richieste in parallelo). Le carte nuove da scambio ora hanno la quantità 1 esplicita. Test tests/friends.js e tests/scambia_tab.js aggiornati.

## v453 (PullTime) / c20 (PullBinder)
- Corretto il «rate limit exceeded» di GitHub: il precaricamento per l'uso offline scaricava ~1150 file in pochi secondi a ogni telefono nuovo e GitHub bloccava l'indirizzo. Ora va piano (un file alla volta, massimo 120 per apertura, parte dopo 25 s e si ferma al primo rifiuto) e finisce nel giro di qualche apertura.
- Se GitHub risponde con un errore (limite, 5xx) l'app si apre comunque dall'ultima copia salvata invece di mostrare la pagina d'errore.

## v452 (PullTime)
- Set e Pokédex completati. Icone dei set (album e bustine): contorno oro fisso sui set finiti; sull'icona selezionata un anello blu di avanzamento (nessun anello sulle altre, nessuna soglia 80%). Pillole delle regioni del Pokédex: contorno oro a regione finita.
- Effetto una sola volta: appena l'ultima carta è entrata nell'album (o nel Pokédex, che prima risale in cima) l'icona fa un lampo oro con scintille e il banner «Set completato / Pokédex completato». I flag (set e regioni già celebrati) stanno nel backup e nel cloud; nessuna ripetizione. Chi ha già un set completo lo vede la prima volta che apre quel set.
- Aggancio pronto per la carta promo di premio (SDPROMO, vuoto finché non arrivano le carte). Test tests/setdone.js.

## v451 (PullTime)
- Topps fuori da PullTime: non compare più nell'album né nelle statistiche (il totale «carte scoperte» scende di 151, quindi parte da 228 coi set sbloccati). I dati Topps restano nel codice, in stand-by. Test tests/topps_hidden.js.

## v450 (PullTime)
- Statistiche: «Carte scoperte» e «Set completati» (e i totali) contano solo i set attualmente sbloccati e lasciano fuori le carte Promo delle missioni (set Promo e carte extra). Sbloccando un set, le sue carte entrano nel conteggio. Test tests/stats.js.

## v449 (PullTime)
- Schermata Converti/Scambia: la scheda «Scambia» ora apre direttamente Amici (niente più tasto separato). Lo scambio a codici resta come «Scambio con codice» dentro Amici, per chi non ha il cloud. Test tests/scambia_tab.js.

## v448 (PullTime)
- Amici e scambi nel cloud. Nuovo tasto «Amici» accanto a Converti/Scambia: codice amico di 6 caratteri (diverso dal codice di accesso), aggiungi amico con il suo codice (richiesta → accetta), pagina amico con le sue doppie che ti mancano e le tue che gli mancano, sua collezione intera per set, proposta di scambio (stessa regola di rarità di prima), Posta con ricevute/inviate/chiuse, accetta/rifiuta/annulla, scadenza 24 h, pallino rosso sul tasto per le novità.
- Le carte offerte in una proposta in attesa sono riservate (non convertibili né offribili altrove). Lo scambio accettato si applica subito a chi accetta e alla prima apertura a chi ha proposto, una volta sola: gli id applicati stanno anche nel backup e nel cloud.
- Serve eseguire una volta carddex-supabase-3.sql in Supabase (tabelle profiles, collections, friendships, trades con regole di sicurezza). Prova: tests/friends.js con tests/lib_sb.js (finto Supabase con le stesse regole).

## v447 (PullTime)
- Ultima carta → riepilogo (bustine normali): stesso velo dell'apertura. Prima la fascia diventava bianca subito, con le carte scure ancora sotto, e passava per un grigio-azzurro intermedio. Ora una sola variazione, a velo pieno. Il riepilogo di Lucky/God resta com'era.
- Con il velo attivo la fascia non segue più le sfumature intermedie (rampa): cambiava troppo presto. Test tests/wash_summary.js.

## v446 (PullTime)
- Apertura bustina → prima carta (normali, Lucky, God): dal video la fascia in alto cambiava quando il velo bianco era ancora trasparente (si vedeva fascia scura su pagina chiara). Ora il velo diventa opaco in ~130 ms, resta pieno fino a ~440 ms e svanisce entro ~790 ms; la fascia cambia al centro della fase piena, agganciata al tempo del velo (non a un timer fisso), e nello stesso istante il velo prende il colore nuovo della fascia, quindi velo, fascia e sfondo coincidono. Test tests/wash_sync.js (velo ≥0,95 e colore uguale alla fascia al cambio, per bustina normale, Lucky e God).

## v445 (PullTime)
- Backup e cloud: ora includono anche l'ordine «Personalizzato» delle carte (trascinamento di v443), prima non veniva salvato né nel file né nel cloud. Test tests/backup.js (esporta → cancella tutto → importa → stesso ordine, stesse carte e possessi).

## v444 (PullTime) / c19 (PullBinder)
- PullBinder alleggerito: tolto il codice del gioco bustine (missioni, conversione, scambi, riepiloghi: ~100 KB, 1,21 → 1,12 MB). Mantenute le funzioni generali (tema, barra alta, guardia barra in basso, backup, cry) e messi segnaposto neutri per i pochi richiami condivisi. Nessun dato salvato toccato. PullTime resta com'è (il gioco serve, e il codice collezione è poco).
- Uso offline: sw.js v2 (pagine, icone e manifest in anticipo; copia di sicurezza per ogni file) e, una volta, solo con Wi-Fi, scarica in background loghi, sprite e versi (~12 MB, 1158 file). Le carte restano "dopo la prima vista". Test tests/offline.js.

## v443 (PullTime) / c18 (PullBinder)
- Album: carte trascinabili. Tieni premuto ~0,35 s per sollevare la carta, trascinala: una linea blu verticale indica il punto di inserimento tra due carte; dopo una breve pausa le carte slittano in anteprima; rilasciando la carta si inserisce lì (le altre scorrono di una). Vicino ai bordi dello schermo (40 px) la pagina si gira dopo 0,6 s e il trascinamento continua. Disattivato con ricerca/filtri attivi e nel Pokédex.
- Il primo spostamento crea l'ordine «Personalizzato» (PullBinder: «Custom», già gestito da albWatch; PullTime: nuova voce nel menu Ordine, si ritrova quando lo si riseleziona). Toast «tocca per annullare».
- PullBinder: rilasciando una carta sollevata senza spostarla si apre il menu come prima. Test: tests/drag.js.

## c17 (PullBinder)
- Carte Allenatore olografiche: effetto holo e riflesso allineati all'illustrazione (come PullTime v442).

## v442
- Carte Allenatore olografiche: effetto holo e riflesso ora allineati all'illustrazione (che è più bassa e più bassa di altezza rispetto ai Pokémon): viewer, bustine e riepilogo. Test tests/trainer_holo.js.

## v441
- Apertura bustina: il lampo bianco al taglio ora sfuma in ~0,2 s (prima ~0,6 s) e la fascia in alto cambia colore a metà di quella sfumatura (170 ms dopo il taglio): pagina e fascia cambiano insieme, come un taglio netto, invece di una fascia che scatta e una pagina che sfuma piano.

## v440
- Apertura bustina: il lampo azzurro al taglio (#pkwash) ora è bianco/grigio chiaro come lo studio (scuro in tema scuro), quindi la transizione è solo bianco → oro/argento/colore della prima carta.
- Fascia in alto: segue il lampo (non più la sola dissolvenza dello studio); il colore finale scatta a metà della dissolvenza della pagina (450 ms dopo il taglio) invece che prima.

## v439
- Fascia in alto (tutte le bustine): tolto il rimbalzo di colore a fine transizione (la rampa continuava dopo il colore finale); il colore finale arriva dopo la dissolvenza. Aggiunto tests/band_meta.js.

## v438
- Fascia Lucky/God: la pagina passa a oro/argento in 0,16 s (prima ~1 s) e la fascia cambia colore nello stesso momento, così lo scatto di iOS non si nota più.

## v437
- Fascia Lucky/God: l'aggiornamento graduale del colore ora sostituisce il meta theme-color (come fa già il resto dell'app) invece di modificarlo, perché iOS ignorava le modifiche semplici.

## v436
- PullTime: fascia in alto nei Lucky/God Pack: invece di restare bianca e poi scattare al colore finale, ora scorre gradualmente (bianco → argento/oro) insieme alla dissolvenza dello sfondo, aggiornando anche il colore della barra di stato a ogni frame.

## v435
- PullTime: nel riepilogo della bustina le carte olografiche non hanno più il contorno giallo; hanno invece il simbolino olo in alto a destra, come nell’album.

## v434
- Lucky/God Pack: il colore della fascia in alto (sfondo di pagina e colore barra di stato) non cambia più al momento del taglio ma insieme alla dissolvenza dello sfondo da bianco a oro/argento; cambiate solo la classe che decide il colore (gband, aggiunta quando lo sfondo inizia a sfumare) e il ritardo del colore della barra di stato (0,3 s). Le altre fasi non cambiano.

## v432
- Lucky/God Pack: la fascia in alto non diventa più oro di colpo mentre lo sfondo è ancora bianco; ora sfuma insieme allo sfondo (circa 0,6 s). Nel riepilogo resta dorata/argento. Cambiata solo una regola grafica, la logica della fascia è invariata.

## v431
- Lucky/God Pack: nuovo effetto al taglio al posto del fascio rigido: colonna di luce morbida che sale e svanisce in meno di 1 s, lampo al taglio e scintille che salgono (oro per la God, argento per la Lucky); tutto sparisce prima dell’arrivo della prima carta.

## v430
- PullTime: corretto il lampo di luce che compariva lontano dalla carta all’inizio dell’alone d’oro quando una carta entra nella tasca (album e Pokédex): l’alone ora parte invisibile e già centrato sulla carta.

## v429
- DEV: aprendo una bustina normale mentre le carte di prova sono ancora attive, la prova viene chiusa prima (contatore Lucky e carte tornano com’erano) e la bustina normale conta e salva regolarmente.

## v428
- DEV: le carte dei Lucky/God Pack forzati entrano davvero nell’album e nel Pokédex (con le animazioni di ingresso) e spariscono quando, finite le animazioni, esci dalla pagina; se l’app viene chiusa o ricaricata prima, tornano subito come prima. Durante la prova il salvataggio nel cloud è sospeso.

## v427
- PullTime: alone di luce quando una carta entra nella tasca (album e Pokédex) più dorato e un po’ più ampio; ora è un alone radiale uniforme che copre anche le carte vicine, senza il tratto che partiva da lontano.

## v426
- Lucky/God Pack: la scritta è esattamente a metà tra il nome del set e il badge «Nuova carta».

## v425
- Lucky/God Pack: fascia in alto fissa (oro per la God, argento per la Lucky) invece del colore della carta, anche nel riepilogo; fondo oro più scuro con brillantini come nell’effetto olografico; la Lucky ha lo stesso fondo ma argento; scritta «Lucky Pack!» / «God Pack!» sotto il nome del set; fascio di luce più breve e prima carta con ingresso ritardato e più lento (solo in questi pack); riepilogo con lo stesso fondo.

## v424
- PullTime: set EX Deoxys corretto: Pokémon Hoenn, allenatori ed energie erano finiti per errore tra le carte escluse; ora la bustina dà 9 carte (23 comuni, 17 non comuni, 36 rare tra cui le ex) e l’album ha 87 carte ottenibili. Restano escluse solo le carte Kanto/Johto.

## v423
- PullTime: Lucky Pack (1/20, garantita dopo 20 bustine senza) e God Pack (1/100). Lucky: penultima carta come slot raro, ultima olografica garantita. God: tutte rare (con la solita chance di olo), ultima olografica garantita, senza doppioni. Stesso numero di carte della bustina normale.
- Al taglio: fascio d’argento (Lucky) o d’oro (God); nella God fondo oro luccicante durante lo sbusto e nel riepilogo.
- DEV: prima del taglio compaiono Normale/Lucky/God; la bustina forzata è di prova e non salva nulla (né album, né Pokédex, né statistiche, né contatore).
- Test: tests/lucky.js

## v422 / c16
- PullTime: «Album bustine» diventa «Album» con l’icona del libro aperto (quella della collezione personale).
- PullBinder: «Collezione personale» diventa «Album».

## v421
- PullTime: nell’ingresso delle carte nella tasca (album e Pokédex) il suono di scivolamento parte con il movimento; all’arrivo, insieme a luce e riflesso, suona il campanello del Pokémon nuovo dello sbusto.

## v420 / c15
- Icone dei set EX: ultime quattro rimesse nell’ordine giusto (Sandstorm, Dragon, Leggende Nascoste, Deoxys), prima erano invertite.
- PullTime: tenendo premuta una carta nell’album non si apre più il menu opzioni.

## v419 / c14
- Icona del set Rubino e Zaffiro sostituita con quella giusta (ottagono); la gemma rettangolare resta a Smeraldo (non attivo). Ordine dei set EX invariato: R&S, Sandstorm, Dragon, Leggende Nascoste, Deoxys.

## v418
- PullTime: foto reali delle bustine EX (Rubino e Zaffiro, Tempesta di Sabbia, Drago, Leggende Nascoste, Deoxys), 4 per set, ordinate per numero di Pokédex del Pokémon raffigurato. Immagini in packs/.

## v402
- Riepilogo sbusto: pkKick (scroll a 0, ricalcolo viewport con +1px su html, riallineamento ripetuto, evento resize) per evitare la barra in basso abbassata su iOS. Non riproducibile in Chromium: da verificare su iPhone. Ripiego: v401

## v417 / c13
- Icone: cerchio della sveglia e copertina dell’album centrati al pixel nell’icona.

## v416
- PullTime: nuova icona (sveglia blu con tre carte, piedini blu). Per vederla sulla Home: rimuovere e riaggiungere l’app.

## c12
- PullBinder: nuova icona (raccoglitore con tre carte e pokéball); manifest con le icone nuove. Per vederla sulla Home: rimuovere e riaggiungere l’app.

## v415
- Pokédex: pausa tra una carta e l’altra come nell’album (640 ms invece di 420).
- README con i nomi nuovi.

## c11
- PullBinder: tolte le immagini delle bustine del gioco (non usate): da 3,9 MB a 1,2 MB. Copia di sicurezza: tag git pre-cleanup-v414.

## v414 / c10
- Barra in basso (iOS): guardia generale che controlla ogni 1,5 s, a ogni tocco, al rientro e a ogni cambio di viewport; se la pagina è scivolata la riallinea (prima lo faceva solo a fine sbusto). Si ferma da sola se non serve (max 4 interventi in 15 s).

## v413 / c9
- Versi: le fonti si provano in ordine (PokeAPI, poi Showdown solo se manca) invece di una gara: stesso verso a ogni apertura.

## v412 / c8
- Versi: fonte principale PokeAPI (con file locali, script `tools/scarica_versi_pokeapi.py`), Showdown come riserva. Finché lo script non è stato lanciato il suono resta quello di prima.

## v411 / c7
- Versi dei Pokémon riportati esattamente come in v409/c5 (fonte Showdown, volume e filtri originali).

## v410 / c6
- Statistica «Carte uniche» → «Carte scoperte» (entrambe le app).
- Versi: tentata una modifica (livellamento, fonte), annullata in v411/c7.
- PullTime: la ricerca nell’album non mostra più carte non ottenute di set ancora bloccati.

## v409 / c5 — Nuovi nomi
- App 1 ora si chiama **PullTime**, App 2 **PullBinder** (titolo, nome sotto l’icona, manifest, testi che nominavano CardDex).
- Invariati: indirizzi dei file, chiavi dei dati, cache: nessun dato toccato.

## v401
- Suono carta in tasca +16% volume. Album: pausa tra una carta e la successiva 640ms (era 420), +320ms se la prossima è su un'altra pagina (niente sovrapposizione col suono del giro pagina). Ripiego: v400

## v400
- Suoni: taglio busta nuovo (S1, crepitii irregolari su fruscio di fondo); carta in tasca F1 (chiusura più marcata, volume un po' più alto). Ripiego: v399

## v399
- Riscatto missione misteriosa: stessa sequenza della nota (carta girata, attesa, giro) + la carta girata trema (1.4s) prima di girarsi. Ripiego: v398

## v398
- Suono 'carta che entra': volume +20% circa. Ripiego: v397

## v397
- Suono 'carta che entra': nuova versione E3 (struscio morbido che scende e si assesta, nessun tonfo). Ripiego: v396

## v396
- Rara: bagliore circolare esteso come l'holo (alone 120vw/x1.25, anello fino a x2.1).
- Passaggio App/Dev: doppio tap sull'icona Account del menu (se lo sviluppo è sbloccato); tolta la sezione Sviluppo dalle Impostazioni. Ripiego: v395

## v395
- Audio sintetico: corretto un click iniziale in ogni strato dei suoni (guadagno di partenza 1 invece di ~0); tutti gli effetti sonori sintetici ora partono puliti. Ripiego: v394

## v394
- Suono 'carta che entra': chiusura più marcata (assestamento morbido a ~150ms), strusciata leggermente più corta. Ripiego: v393

## v393
- Suono 'carta che entra': aggiunto pochissimo corpo morbido in coda. Ripiego: v392

## v392
- Suono 'carta che entra': solo strusciata di carta (attacco morbido, ~0.25s), senza colpo finale. Ripiego: v391

## v391
- Pokédex: le sagome grigie non vengono più ricreate a fine riempimento (dxPatch le lascia intatte).
- Suono 'carta che entra' più leggero: solo fruscio/strusciata di carta, senza colpo grave.
- Sbusto: precaricamento versi scaglionato (carta corrente+2 invece di tutte e 11 subito), niente doppio layout e niente ripittura dello sfondo se invariato, buffer rumore creato in anticipo. Ripiego: v390

## v390
- Sfondi: il colore segue il tipo stampato sulla CARTA (dati per carta) invece del tipo del Pokémon; ripiego sul tipo del Pokémon dove manca il dato. Ripiego: v389

## v389
- Pokédex: drawDex aggiorna la griglia sul posto (dxPatch) invece di ricrearla: niente flash all'inizio e alla fine del riempimento carte. Ripiego: v388

## v388
- Riepilogo->icona album: ripristinata transizione originale (v386); un solo suono 'carta in tasca' all'arrivo nell'icona (non uno per carta).
- Riflesso rara/holo ancora un po' prima (755/1190ms).
- Pokédex: il ridisegno finale non taglia più bagliore/riflesso dell'ultima carta (attende la fine dell'animazione). Album: scatto non riproducibile in test. Ripiego: v387

## v387
- Riepilogo: suono 'carta in tasca' a ogni carta che entra nell'icona album; a fine volo nessuna pausa/dissolvenza (titolo e bottoni spariscono subito, chiusura immediata).
- Riflesso rara/holo leggermente prima (790/1230ms); verso nello sbusto resta insieme al riflesso.
- Contatori statistiche: frazione sempre centrata (anche 463/1430), font ridotto se serve.
- Account: casella nome con contorno blu 3px senza riempimento, nome in blu. Ripiego: v386

## v386
- Suono carta che entra in tasca (album/Pokédex): da thud sintetico a 'scivolata + schiocco' di carta (rumore filtrato). Ripiego: v385

## v385
- Visore (album, Pokédex, bacheche): verso di nuovo ai tempi originali; il riflesso resta dopo l'effetto di luce. Nello sbusto verso e riflesso restano insieme dopo gli effetti. Ripiego: v384

## v384
- Rara/Holo: il riflesso sulla carta parte dopo gli effetti circolari (rara 850ms, holo 1300ms) e il verso parte insieme al riflesso; vale per sbusto e visore. Ripiego: v383

## v383
- Account: Carte uniche / Set completati come frazione: numero, linea, totale; linea larga come "429" in entrambi. Ripiego: v382

## v382
- Account: nei cerchi Carte uniche / Set completati il "/totale" è azzurrino (come l'anello non completato) e la sbarra è alta come le cifre. Ripiego: v381

# CardDex – aggiornamenti

Il più recente in alto. Ogni voce è un caricamento sul sito.

## v381 — Account: sbarretta davanti al totale in grigio (122 sopra, /429 sotto). Ripiego: v380

## v380 — Account: nei contatori a frazione il numero raggiunto resta blu, sbarretta e totale in grigio. Ripiego: v379

## v379 — Account: numero, sbarretta e totale dei due contatori a frazione tutti della stessa dimensione (16px); contatori semplici invariati. Ripiego: v378

## v378 — Account: contatori di completamento scritti nel cerchio come "103/" a capo "429" (tolta la riga "su N"). Ripiego: v377

## v377 — Account: Carte uniche e Set completati con anello di avanzamento e riga "su N" (totali dei soli set sbloccati); Bustine e Carte ottenute con anello pieno. Ripiego: v376

## v376 — Account: spaziature omogenee (titolo → etichetta → blocco identico per Account e Impostazioni; etichetta "Salvataggio"; 26px prima di ogni titolo). Ripiego: v375

## v375 — Account: contorno dei cerchi 3px (stesso spessore dei numeri). Ripiego: v374

## v374 — Account: cerchi statistiche a contorno blu con numero blu (stile icone menu); avatar pieno blu con iniziale bianca. Ripiego: v373

## v373 — Account: statistiche in cerchi blu (stesso stile e dimensione dell avatar) con etichetta sotto; nuova statistica "Set completati". Ripiego: v372

## v372 — Account: tolto il titolone; ordine nome, statistiche, titolo "Account" (stesso stile di Impostazioni), azioni cloud, Impostazioni. Nome e numeri statistiche stessa dimensione dei titoli (22px). Ripiego: v371

## v371 — Scheda Utente rinominata Account; statistiche subito sotto il nome (senza titolo), poi azioni cloud, poi Impostazioni. Ripiego: v370

## v370 — Utente: statistiche (Bustine aperte, Carte ottenute, Carte uniche). Migrazione: bustine già aperte x 11 carte; da ora conteggio reale; missioni vere contano, quelle di prova no. Incluse nel backup e nel cloud. Ripiego: v369

## v369 — Utente: azioni cloud come lista pulita (stile Impostazioni) invece di pulsanti; codice di accesso in riga con Copia e "L ho salvato". Ripiego: v368

## v368 — Cloud: cronologia versioni (ultime 12 sul server, 1 ogni 2h) con ripristino da Utente; promemoria "salva il codice" finché non confermato. Richiede carddex-supabase-2.sql. Ripiego: v367

## v367 — Cloud: se telefono e cloud hanno gli stessi dati (dopo Esci e rientro) ricollega senza chiedere; confronto indipendente dall ordine delle chiavi. Ripiego: v366

## v366 — Cloud (Supabase): account con codice di accesso (16 caratteri), salvataggio automatico di collezione, bustine, missioni, bacheche; accesso da altro telefono; conflitti con scelta. Backup ora include missioni. SQL in carddex-supabase.sql. Ripiego: v365

## v365 — Scheda "Utente" al posto di Impostazioni (icona profilo): scheda con nome utente modificabile (locale) + Impostazioni dentro. Cloud/scambi: da fare. Ripiego: v364

## v364 — Riscatto: retro in attesa più a lungo (~0,95s), passaggio alla carta aperta in dissolvenza (560ms) senza stacco. DEV: seconda missione di prova "Venusaur holo" (set Base) segreta, con animazione. Ripiego: v363

## v363 — Missioni, riscatto: animazione ricompensa. Carte mostrate: retro che sale con raggi dorati, si gira, flash + effetti; carte segrete: sagoma sigillata con ? che trema ed esplode. Tocco per saltare. Poi si apre la carta come prima. Ripiego: v362

## v362 — Missioni: cerchio blu con ! (stesso stile della V) per le missioni completate da riscattare. Ripiego: v361

## v361 — Tolti aptici iOS (interruttore, prova, trucco switch): bloccato da iOS 26.5, non fattibile da web. Resta solo vibrate Android invisibile. Ripiego: v360

## v360 — Impostazioni: tasto "Prova vibrazione" con diagnostica (API vibrate / switch). Ripiego: v359

## v359 — Volumi: versi -30% (.8→.55); nuova, rara, holo, guadagno alzati (circa +80%) per avvicinarli ai versi; effetti secondari invariati. Ripiego: v358

## v358 — Aptici: swipe carte aperte, sbusto, preferiti, conferma bacheca, carta in tasca (album/Pokédex), raggruppo carte dopo riepilogo + ingresso icona Album; interruttore Vibrazione in Impostazioni; Android vibrate, iPhone tick switch (da verificare). Ripiego: v357

## v357 — Carta holo aperta (album/Pokédex/bacheca): animazione identica allo sbusto (aggiunti alone e riflesso). Ripiego: v356

## v356 — Pokédex: in carta aperta si scorre al Pokémon successivo (una carta per Pokémon, non le altre dello stesso); all uscita il Pokédex si centra in verticale sull ultimo Pokémon visto. Ripiego: v355

## v355 — Verso carta aperta (album/Pokédex/bacheca): parte a istante fisso, a carta completamente aperta (330ms apertura, 240ms scorrimento); animazione rarità allineata. Sbustate invariate. Ripiego: v354

## 29 ottobre

- **v245** · Preparazione (invisibile): album personali e album del gioco hanno definizioni separate; salvataggi invariati. Ripiego: v244.
- **v244** · Nomi italiani di allenatori ed energie dei set EX Hoenn presi da tcgdex e salvati sul telefono (se mancano restano in inglese, nuovo tentativo dopo 7 giorni). Ripiego: v243.
- **v243** · Holo EX: leggero offset verso l'esterno solo per la finestra dell'illustrazione, nessun offset per il bordo holo. Ripiego: v242.
- **v242** · Versi dei Pokémon di terza generazione (252–386) nell'album Hoenn. Ripiego: v241.
- **v241** · Holo delle carte EX (Hoenn): finestra misurata per set, bordo con brillantini sulle carte ex, ritaglio del cerchietto dell'evoluzione; vale anche per la condivisione. Ripiego: v240-ok.
- **v240** · Album Hoenn: del set Deoxys restano solo le 6 carte di Deoxys; tolte le altre carte, gli allenatori e le energie di quel set. Ripiego: v239-ok.
- **v239** · Riga dei set: tolto lo scorrimento ad anello, ora si ferma al primo e all’ultimo set. Ripiego: v238-ok.
- **v238** · Riga dei set: tolto il blocco ai tocchi sul contenitore che su iPhone impediva lo scorrimento col dito. Ripiego: v237-ok.
- **v237** · Album Hoenn ridotto a 5 set (Rubino e Zaffiro, Tempesta di Sabbia, Drago, Leggende Nascoste, Deoxys): 135 Pokémon, 45 allenatori, 13 energie. Scelta della carta in ordine di uscita dei set. Ripiego: v236-ok.
- **v236** · Riga dei set: scorrimento continuo ad anello (dopo l’ultimo set ricomincia il primo, in entrambe le direzioni). Ripiego: v235-ok.
- **v235** · Nuovo album Hoenn (terza generazione): 135 Pokémon con scelta della carta tra 7 set EX (Rubino e Zaffiro → Smeraldo), più 73 allenatori e 26 energie (nomi in inglese per ora). Riga dei set scorrevole in orizzontale. Ripiego: v234-ok.
- **v234** · Icone dei set: non selezionate col colore dei tasti della barra in basso, selezionate in blu come il tasto attivo. Ripiego: v233-ok.
- **v233** · In alto a sinistra un solo tasto acceso/spento (icona persona): acceso = album personale, spento = album di gioco. "Pagina x / y" esattamente a metà tra album e pallina dello slider. Ripiego: v232-ok.
- **v232** · Sbusto: il velo chiaro tra bustina e prima carta ora sfuma in 0,15 s (era 0,7 s) e la barra in alto cambia a metà, così lo scarto è di pochi fotogrammi. Ripiego: v231-ok.
- **v231** · Barra in basso a 3 tasti (Bustine · Album · Impostazioni). In alto a sinistra interruttore Collezione/Album di gioco (stessa pagina e stesso set), contatore al centro, testo "Pagina x / y" tra album e slider. Ripiego: v230-ok.
- **v230** · Converti doppie: stesse rarità raggruppate, dentro ciascuna ordine per numero di collezione. Ripiego: v229-ok.
- **v229** · Sbusto: fascia sottile in alto ora cambia insieme alla pagina (prima restava col colore della carta precedente); nell’apertura bustina → prima carta la barra cambia a metà dissolvenza, non all’inizio. Ripiego: v228.
- **v228** · Sbusto: la barra in alto e lo spazio sotto seguono a ogni fotogramma il colore reale dello sfondo (bustina → prima carta e tra le carte). Note tecniche in NOTE-BARRA-ALTA.md. Ripiego: v227.
- **v227** · Carta aperta: scorrendo tra le carte, la barra in alto e lo spazio sotto seguono frame per frame il colore dello sfondo (niente salto a metà). Ripiego: v226.
- **v226** · Corretto errore della v225: il nome della classe collideva con l’interruttore (.sw) e riduceva la carta aperta durante lo scorrimento.
- **v225** · Carta aperta: scorrendo tra le carte la dissolvenza dura 0,26s e la barra cambia a metà (0,12s), così il salto della barra è quasi impercettibile.
- **v224** · Carta aperta: i pulsanti in alto prendono il colore della carta con la stessa dissolvenza della pagina (prima saltavano subito al colore nuovo).
- **v223** · Carta aperta: scorrendo tra le carte la barra cambia colore a metà dissolvenza (0,25s), non prima della pagina.
- **v222** · Carta aperta e full screen: titolo e pulsanti 8px più in basso, sotto la sfumatura che iOS disegna in cima.
- **v221** · Pulsanti in alto (carta aperta, full screen, scelta bustina, sbusto) riallineati alla barra dell’album: erano 14px troppo in basso (doppio abbassamento).
- **v220** · Ripristinata la v218 (l’altezza originale dei componenti rompeva la barra in alto). Il tentativo v219 è annullato.
- **v219** · Componenti riportati all’altezza originale (tolto l’abbassamento di 14px). Ripiego: v218.
- **v218** · Sbusto: lo sfondo della pagina parte subito e la barra cambia colore a metà dissolvenza (0,38s dopo), per evitare la banda gialla in cima tra bustina e prima carta.
- **v217** · Avvio: sfondo del tema applicato subito (niente lampo nero in cima); sbusto: barra e spazio in cima cambiano prima, lo sfondo della pagina dopo 0,23s e con dissolvenza più lunga (0,7s) tra le carte.
- **v216** · Sbusto: tolto il nero forzato all’inizio dell’apertura (causava il lampo scuro tra bustina e prima carta); ritardo cambio colore 0,15s anche per le fasi intermedie.
- **v215** · Sbusto: la barra cambia colore a metà dissolvenza (dall’apertura pacchetto alla prima carta e dall’ultima al riepilogo) invece che subito.
- **v214** · Ripristinato il comportamento della v212 (barra che seguiva bene lo sbusto): tolti transizione sul colore dell’html e ritaglio disattivato nello sbusto, che bloccavano la barra. Solo gli angoli in alto restano dritti.
- **v213** · Angoli in alto dritti; colore dello spazio in cima con transizione (barra più fluida nei cambi schermata); durante lo sbusto le carte non vengono più ritagliate nei 14px in alto.
- **v212** · Esperimento: app abbassata di 14px ma niente fascia nera; lo spazio sopra prende il colore della pagina (come la barra di stato). Ripristinato il colore nello sbusto.
- **v211** · Fascia nera: striscia fissa nera in cima alla finestra e sfondo del body nero (iOS stava leggendo il colore dalla pagina).
- **v210** · Fascia in alto SEMPRE nera in ogni schermata e tema (verticale): l’app inizia 14px più in basso con angoli arrotondati; barra di stato fissa nera, niente più cambi colore.
- **v209** · Sbusto: barra in alto sempre nera con angoli arrotondati sul colore della carta (iOS non aggiornava la barra qui).
- **v208** · Full screen: impulso nero in cima (5px) animato dal colore precedente; sbusto: sfondo e striscia in cima con transizione di colore (come la carta aperta).
- **v207** · Bustine infinite (PKTEST) e sbusto completo incluso nel test automatico.
- **v206** · Test automatico nel pannello debug (▶ AVVIA TEST): nessuna modifica al comportamento dell’app.
- **v205** · Sbusto: barra alta e X seguono lo sfondo sotto (X semitrasparente, striscia dietro i contenuti); impulso fullscreen dietro il titolo; cambio tema in Impostazioni: barra anticipata senza scatto.
- **v204** · album: barre in alto di nuovo fisse (niente sfocatura) ma nascoste mentre sono aperti carta/sbusto/Impostazioni, così iOS non le legge; entrando/uscendo dal tutto schermo un velo di 14px colorato forza iOS a rileggere il colore
- **v203** · carta aperta: tornati i rinforzi del colore della barra (v193) e la barra degli album non è più "fixed" (iOS la leggeva); a schermo intero la barra resta nera
- **v202** · album: la barra fissa in alto (v201) veniva letta da iOS per il colore della barra di stato e restava trasparente → striscia; ora ha il colore corrente
- **v201** · album (verticale): le due barre in alto sono fisse sopra la pagina e senza ritaglio, come nelle Bustine, per togliere la sfocatura; posizioni identiche a prima
- **v200** · carta a schermo intero: barra di stato nera; tolte le riaffermazioni ripetute del colore (facevano ripartire la sfumatura della barra)
- **v199** · sbusto: la regola del tema chiaro batteva il fondo del mazzo (barra restava nera, ora colore carta); la X del mazzo segue subito il colore della carta, senza sfumare dal precedente
- **v198** · Impostazioni: il contenitore della pagina (a schermo intero) ora ha lo stesso colore della barra di stato, così iOS la aggiorna al cambio tema
- **v197** · carta aperta: lo sfondo di base del visualizzatore restava #05060a (una regola più forte batteva la mia) e iOS lo usava per la barra; ora segue il colore della carta
- **v196** · barra di stato dopo il cambio tema: il velo di dissolvenza restava a schermo intero con il colore del tema vecchio e iOS lo usava per la barra; ora è non campionabile (absolute + nascosto a riposo)
- **v195** · barra di stato: anche lo sfondo di <body> segue il colore corrente (iOS lo usava e restava nero)
- **v194** · pannello diagnostico (5 tocchi veloci in alto a sinistra, o ?dbg): mostra standalone, margini, altezze, colore barra di stato e ultimi cambi
- **v193** · barra di stato: il colore (theme-color) viene riaffermato più volte dopo ogni cambio, per evitare che iOS resti sul colore vecchio
- **v192** · fascia in alto: tolto black-translucent (iOS 26.1+ ci disegnava sopra uno scrim nero), il colore della barra di stato ora segue la pagina; Holo più vicino al simbolo rarità
- **v191** · senza bustine: contatore a 0, le 3 bustine sbiadite e non selezionabili, titolo "Prossima bustina tra …", niente più bustina che scende
- **v190** · carta aperta e sbusto: il colore della carta arriva fino in cima al telefono, senza fascia nera/bianca
- **v189** · Limite di 2 bustine al giorno (costante PKDAILY, da portare a 1 più avanti); tolta la modalità prova (bustine illimitate); le bustine partono da 2 oggi; aperture bloccate a 0 disponibili
- **v188** · Moneta come unità più vicina al numero (Converti doppie e Pokédollari)
- **v187** · Converti doppie: i numeri con la moneta centrati sotto le scritte «Pokédollari» e «Da convertire»
- **v186** · Converti: nessun lampo bianco dopo «Converti» (le carte non vengono più ridisegnate, si aggiornano sul posto); messaggi con la spunta al posto del punto esclamativo
- **v185** · «Da convertire»: blu pieno (#0a84ff) subito, senza dissolvenza di opacità
- **v184** · Converti doppie: tolto Azzera; barra con «Pokédollari» (disponibili) a sinistra, «Da convertire» al centro (0 sbiadito, blu e con piccolo ingrandimento a ogni variazione), Converti a destra; dopo la conversione il totale a sinistra si ingrandisce e si aggiorna
- **v183** · Orizzontale: bordo sopra e sotto dell'album entrambi minimi (4px), il sotto non è più allargato dalla barra di sistema
- **v182** · Pannelli Pokédollari e Bustine: tolti i sottotitoli sotto le barre di progresso
- **v181** · Barra Bustine: tolto il contatore dal tasto Pokédollari; scambio scritto «10 Pokédollari → 1 bustina»
- **v180** · Carta aperta: tolti i tre puntini; nome e riga info (set · numero · rarità) alti 44px come i tasti e allineati in cima, con icone e testo sulla stessa linea
- **v179** · Striscia in alto: un'unica funzione aggiorna sfondo, barra di stato e meta a ogni cambio (tema, mazzo, visualizzatore) e il colore della carta arriva da cima a fondo; Pokédollari al posto di «punti» ovunque, scambio «10 ₽ → 1 bustina»; sulle doppie 1/2/3 monetine con logo più fine; +/− visibili in scuro; puntini prima della tavolozza; barra Bustine con tre icone uguali e contatori in basso a destra; angoli del mazzo corretti (la classe .sw delle pareti ereditava gli stili dell'interruttore); alone bianco dietro le bustine in scuro; margine superiore = inferiore in orizzontale
- **v178** · Icone nuove (Untitled UI, tratto 2, 24px, currentColor): Bustine, Album (libro con bustina sulla pagina), Collezione, Impostazioni, stile pagine, opzioni, filtro, cerca, schermo intero/riduci, chiudi, converti, holo, note; moneta con logo ₽ per i punti; cerchio 1/2/3 sulle carte doppie con riempimento bianco
- **v177** · Versi: non partivano durante lo sbusto (c'era un controllo che li bloccava se il visualizzatore era chiuso), ora partono sempre e vengono precaricati all'apertura; moneta con riempimento bianco; tolti i simboli doppie dall'album Gioco; bustine più chiare (+40%) in tutte le viste (nella scelta il filtro non veniva applicato); sfondo scelta/apertura bustina in Classica uguale a Impostazioni (#f2f2f7); striscia in alto: un solo colore sincronizzato (sfondo, meta, barra) a ogni cambio tema
- **v176** · Tolta la View Transition (su Safari rompeva la larghezza della schermata): dissolvenza ora con un velo del colore del tema, uguale per tutti i passaggi; il cambio avviene solo a velo opaco; lente subito reattiva; test su geometria e velo

- **v175** · Dissolvenza più sicura su Safari: niente regole che alterano la barra o la dimensione dello snapshot; se la dissolvenza si blocca (1,2 s) il passaggio avviene comunque e la dissolvenza si disattiva da sola; test del blocco

- **v174** · Passaggi tra i 4 pulsanti: dissolvenza incrociata vera (View Transition), identica per ogni coppia di schermate; la barra resta ferma sopra con la lente animata; risolto l'album che riappariva sotto Bustine (l'animazione di apertura ripartiva a fine passaggio); test aggiornato

- **v173** · Slider: pallino bianco da fermo, vetro trasparente e più grande mentre lo trascini; dissolvenza tra le 4 schermate (ora affidabile anche su Safari); niente album sotto Impostazioni; Impostazioni identiche in Notte e Classica; moneta sulle doppie senza cerchio bianco e grande come la stellina holo; moneta unità con cerchio centrato; aggiunto tests/regress.js (si lancia prima di ogni rilascio)

- **v172** · Barra in basso unica anche in Scegli la tua bustina (prima c'era una copia sotto): la lente scorre sempre, in tutti i passaggi da/verso Bustine; test automatico di tutti i passaggi

- **v171** · Stile Apple Contatti: Classica grigio #f2f2f7 con schede bianche, Notte nero con schede #1c1c1e; Impostazioni identica (titoli di sezione, righe 17px, separatori rientrati, angoli 30px); barre in vetro più fedeli

- **v170** · Lente nav corretta anche verso Bustine; separatori come prima; libro con pagine separate; icona Album meno bianco; moneta in stile icone (anche dopo i totali); slider a margini pagina e senza glitch al cambio; sfondi e dissolvenze del mazzo ripristinati; Impostazioni: titolo all'altezza dei tasti in alto e cornici visibili in Classica

- **v169** · Impostazioni: Effetti sonori, Effetti di luce, Esporta backup; testi allineati ai titoli

- **v168** · Dissolvenza uniforme tra tutte le schermate; moneta con punteggio al posto di rarità e 1x; nav: separatori a tutta altezza, icona Album libro+bustina, via il contatore; slider senza sfondo a tutta larghezza; theme-color corretto e sfondi anti-striscia; bustine più luminose; interruttori blu anche in Classica; carte più spesse; angoli del mazzo arrotondati; verso insieme a Nuova!; doppie: solo +/- cambiano il contatore (area più larga)

- **v167** · Cambio tra le 4 schermate immediato e senza transizioni; slider pagine in vetro; sfondi bianco e nero puri come iOS; icone uniformi (tab piene, spessore 2); barra inferiore unica anche in Scegli la tua bustina con animazione lente; sfondo fisso contro le strisce

- **v166** · Passaggi tra pagine senza scatti né schermate intermedie: un velo uniforme copre il cambio e si dissolve a layout pronto

- **v165** · Stile iOS 27: barra strumenti in cima (44pt, sopra i set), barra inferiore flottante 64pt con effetto liquid glass e lente scorrevole, stessi componenti e posizioni in tutte le pagine, tema Notte e Classica 2026 (quadragies)

- **Transizioni uniformi** tra tutti i tab della barra (dissolvenza del contenuto). Badge nuova/doppia a metà tra titolo e carta. Dal riepilogo la X torna a "Scegli la tua bustina".

- **Widget**: considera solo carte Pokémon da gioco (via Allenatore, Energia e Topps). Va riesportato il file dal menu.

- **Widget**: ora mostra solo l'illustrazione della carta, ritagliata e centrata, a tutto widget senza margini (script `widget/carddex-widget.js` da riaggiornare in Scriptable).

- **Temi Notte / Classica / Auto** per tutte le schermate (anche bustine, converti, punti), indipendenti dalla modalità. **Nuovo tab Impostazioni**: tema, versi (ora anche sulle carte sbustate), modalità lucida, backup. Barra: Bustine · Album | Collezione | Impostazioni. Il pennellino apre direttamente il colore pagine.

- **Struttura nuova, senza Home**: barra unica in basso con tre tab Collezione · Bustine · Gioco. Il cambio è istantaneo (niente ricarica) e l'app si apre sull'ultima modalità usata. Tolti Home e tasto bustina separato.

- **Passaggi più veloci e fluidi**: Home dall'album/bustine senza ricaricare la pagina (dissolvenza), chiusura bustine con dissolvenza, durate ridotte (cambio modalità, apertura bustine). Tolti i punti finali dalle frasi singole.

- **Bustina da aprire**: la X torna alla scelta bustina, tolto "Cambia bustina"; il testo "Tocca la bustina per aprirla" (senza punto) sta sopra la bustina.

- **Backup completo**: un unico file con album Collezione, album Gioco, stato bustine/punti, colore pagine e impostazioni. L'import ripristina tutto; i vecchi backup valgono ancora per l'album corrente.

- **Scegli la bustina con la stessa UI**: barra strumenti in alto (alla stessa altezza di quella dell'album), Home/Album in basso con la bustina evidenziata a destra; tolti i tasti home e X in alto.

- **Nuova UI con barra in basso**: Home e Album al centro (liquid glass), bustina separata in basso a destra solo in Gioco. In cima ora ci sono le espansioni, subito sotto gli strumenti (con contatore carte e pagina). Tolti dall'intestazione nome modalità e tasto Home.
- Mazzo sbustato: simbolo NUOVA/doppia sempre tra titolo e carta (anche in orizzontale), contatore 1/11 centrato nello spazio sotto la carta; posizioni ricalcolate a ogni rotazione.

## 29 ottobre 2026 (novtrigies)
- Messaggi: al posto della spunta ora c'è un punto esclamativo.

## 29 ottobre 2026 (octotrigies)
- Converti doppie: simbolo di rarità in alto a destra.

## 29 ottobre 2026 (septtrigies)
- Simbolo holo negli album tondo; simboli di rarità nelle doppie della stessa dimensione (20px).

## 29 ottobre 2026 (sestrigies)
- Converti doppie: simbolo di rarità in alto a sinistra (cerchio, rombo, stella) e ordine rare → non comuni → comuni (Pokémon, poi Addestramento, poi Energia a parità di rarità).
- Messaggi senza sfocatura (si ridisegnavano male alla chiusura della schermata su iOS).

## 29 ottobre 2026 (cinquetrigies)
- Badge bustine in home spostato sopra l'icona della bustina, come nella barra degli strumenti.

## 29 ottobre 2026 (quattrotrigies)
- Messaggi più visibili: pillola più grande con spunta blu, entrata con piccolo rimbalzo, sfondo più pieno.
- Badge bustine in home: tondo bianco con numero scuro (colore della casella Gioco).

## 29 ottobre 2026 (tretrigies)
- Messaggi dopo conversione e scambio punti: vetro in linea con le barre, centrati sopra la barra, entrambi con punto esclamativo.

## 29 ottobre 2026 (duetrigies)
- Mazzo sbustato: se la carta è girata sul retro non si può passare alla successiva finché non torna di fronte.

## 29 ottobre 2026 (unetrigies)
- Tolta la scritta "carta rara" dall'ultima carta del mazzo.
- Icona punti: numero seguito da "x" (es. 12x), come i contatori delle carte.

## 29 ottobre 2026 (trigies)
- Carta aperta e schermo intero: tasti in alto a destra (…, schermo intero, X) tutti 38px, stessa riga e stesso allineamento dei tasti degli album.

## 29 ottobre 2026 (novvicies)
- Converti doppie: tolta la riga "Tocca una carta…"; testi "Comune 1 punto · Non comune 2 punti · Rara 3 punti".

## 29 ottobre 2026 (octvicies)
- Converti doppie: scorrimento più fluido (tolti maschera e sfocature per carta, sfumatura in basso con un livello fisso, niente ridisegni inutili).

## 29 ottobre 2026 (septvicies)
- Scelta bustina: tolto lo zoom dell'ingresso (spostava la barra giù e poi su); ora solo dissolvenza.

## 29 ottobre 2026 (sexvicies)
- Icona bustina unica (proporzioni 2:3, quadrato centrato) in barre, home e ovunque.
- Barra scelta bustina: niente più scatto su/giù (la posizione è calcolata al caricamento).
- Nuova transizione tra taglio e prima carta: lampo morbido di luce che sfuma sul mazzo, così le animazioni non si mischiano.

## 29 ottobre 2026 (quinvicies)
- Icona bustina con illustrazione centrata più grande; badge bustine in home non più rosso.
- "Apri un'altra": tolto l'effetto in alto; stesso per gli altri tasti blu.
- Tocca l'icona bustina nella schermata di scelta: scheda con bustine apribili, barra che avanza verso la prossima e conto alla rovescia.
- Prima carta: comparsa senza opacità sul contenitore 3D (niente salto finale); il taglio di luce sparisce subito all'apertura.

## 29 ottobre 2026 (quatervicies)
- Icona pennello: punta solo contorno, senza riempimento.

## 29 ottobre 2026 (tervicies)
- Gioco: tutti i tasti (home, contatore, pillole set, barra) con lo stesso stile in vetro bianco; un solo blu per le grafiche (#0a84ff).
- Barra scelta bustina riallineata anche dopo rotazioni/ridimensionamenti.
- Schermata punti senza stella.
- Scegliendo una bustina, titolo e barra sfumano subito.

## 29 ottobre 2026 (duovicies)
- Stile delle pagine album salvato separatamente per Collezione e Gioco (prima cambiarlo in una modalità lo cambiava anche nell'altra).

## 29 ottobre 2026 (unvicies)
- Schermata Converti: barra in basso e tasto X allineati misurando barra e tasti degli album; corretto un conflitto di nome che rimpiccioliva il titolo.

## 29 ottobre 2026 (vicies)
- Barra scelta bustina e barra del riepilogo allineate (misurate) alla barra degli album; riepilogo con tasti in vetro da 38px.
- Tasti home e X con stessa dimensione e posizione dei tasti in alto negli album (anche nel visualizzatore carta).
- Icona bustina senza righe, con quadratino scuro in alto; punta del pennello piena; badge bustine in blu scuro; i punti sostituiscono la stella.

## 29 ottobre 2026 (novodecies)
- Barra scelta bustina identica alla barra degli album (stessa posizione, bottoni tondi da 38px, badge).
- Converti: 0/x grigio finché non si seleziona, poi blu.
- Tolto il lampo ovale all'apertura della bustina; corretto il flash laterale a fine effetto holo (riflesso che tornava visibile per un istante).
- Striscia in alto durante lo sbusto: lo sfondo chiaro dello studio ora viene nascosto del tutto, non solo reso trasparente.

## 29 ottobre 2026 (octodecies)
- Scelta bustina: nomi sotto le tre bustine leggibili (blu scuro, grassetto).

## 29 ottobre 2026 (septendecies)
- Converti doppie: selettore − / n/tot / + in vetro chiaro e più leggero; il numero mostra copie selezionate su copie doppie disponibili.

## 29 ottobre 2026 (sexdecies)
- Barra bustine: i tre tasti hanno la stessa dimensione; frecce dell'icona Converti allineate.
- Converti doppie: carte che scorrono sotto la barra in vetro con sfumatura, − / numero / + su ogni carta, nessun lampeggio al tocco, testo introduttivo su tre righe.

## 29 ottobre 2026 (quindecies)
- Bustine: tolto il pezzetto che usciva dall'angolo alto a destra.
- Prima carta del mazzo: raggi ridisegnati (immagine pre-renderizzata) e effetti sfalsati nel tempo per eliminare scatti.
- Nuova schermata scelta bustina con barra in basso: Converti, Punti, Bustine disponibili.
- Converti doppie: tocca una carta per convertire una copia (comune 1 punto, non comune 2, rara 3); ogni 10 punti si scambia una bustina Set Base.

## 29 ottobre 2026 (quaterdecies)
- Corretto lo spostamento verso il basso delle grafiche (rimossa altezza estesa della pagina).
- Colore della barra di stato: la meta theme-color viene ricreata a ogni cambio, così Safari la aggiorna; sfondo pagina scuro quando è aperto il visualizzatore.
- Dissolvenza leggera all'apertura di visualizzatore, riepilogo, fogli e scelta bustina.

## 29 ottobre 2026 (terdecies)
- Carte sbustate: angoli smussati come nelle carte aperte dall'album.
- Comparsa della prima carta più pulita: arriva dopo che la bustina è sfumata, con entrata più morbida.

## 29 ottobre 2026 (duodecies)
- Bordi delle carte negli album più sottili (tutti gli stili).
- Strisce sopra/sotto: sfondo della pagina esteso a tutto lo schermo senza ripetizioni e colore della barra di stato aggiornato anche nel visualizzatore carta.
- All'avvio non si vede più l'album prima della home.
- Transizioni home↔modalità con dissolvenza; apertura bustine dalla modalità Gioco con dissolvenza morbida.

## 29 ottobre 2026 (undecies)
- Pagine "Trasparente scuro": bordi delle carte da neri a bianchi semitrasparenti, molto più leggeri (tutte le modalità).

## 29 ottobre 2026 (decies)
- Tutti i tasti (home, pillole dei set, contatore, tasti della barra) alti 38px; solo la barra in basso resta più grande. Spaziature ricalcolate in automatico.
- Strisce sopra/sotto le schermate di gioco: lo sfondo della pagina ora prende il colore della schermata aperta.

## 29 ottobre 2026 (nonies)
- Sfondo dietro la carta aperta ora opaco: niente più trasparenze/sfocature che lasciavano passare i colori dell'album sotto; dipende solo dal tipo della carta.

## 29 ottobre 2026 (octies)
- Visualizzatore: sfondo uniforme per tipo, tolto l'alone sfocato dell'illustrazione.
- Mazzo: la carta sotto ha già l'effetto di luce nella posizione giusta quando inizi a sollevare quella sopra (niente scatti al cambio); apertura bustina più leggera (niente riflesso/ombre pesanti, entrata del mazzo più semplice, raggi più piccoli).
- Barra strumenti più in basso (a ridosso della curva dello schermo); gli spazi verticali si riadattano da soli. Tab e barra strumenti hanno la stessa altezza (52 px) e gli stessi margini.

## 29 ottobre 2026 (septies)
- Gioco: titolo e testi del visualizzatore e dei menu di nuovo chiari (ereditavano il blu del tema chiaro).

## 29 ottobre 2026 (sexies)
- Visualizzatore in Gioco: sfondo scuro come prima (con il tema chiaro dietro risultava più chiaro).

## 29 ottobre 2026 (quinquies)
- Modalità Gioco in tema chiaro «liquid glass»: sfondo luminoso come la scena bustina, header, tab, footer e pulsanti in vetro chiaro con testi blu scuro. Le pagine degli album, il visualizzatore e il schermo intero restano invariati.
- Carte energia: sfondo del colore del loro tipo (Fuoco, Acqua, Erba, Lampo, Psico, Lotta, Oscurità, Metallo; le speciali incolore). Le Allenatore restano grigie.
- Spessore carta singola a metà strada tra scala reale e prima (carta aperta 1,8 px; mazzo 1,9 px per carta).
- Holo: effetto rifatto, alone luminoso dietro la carta e riflesso arcobaleno morbido che la attraversa (niente più scatti).
- Colore della barra di stato (theme-color) aggiornato per ogni schermata bustina/mazzo/riepilogo.

## 29 ottobre 2026 (quater)
- Mazzo: sistemato il bug per cui la prima carta sembrava sprofondare ruotando (la faccia non veniva più portata davanti allo spessore) e il bordo chiaro che la incorniciava.
- Spessore intermedio tra le due versioni (carta aperta 1,9 px, mazzo 2,1 px per carta).
- Holo: tolto il secondo lampo di raggi che arrivava fuori tempo; il riflesso arcobaleno ora scorre dentro la carta.

## 29 ottobre 2026 (ter)
- Tolti i riflessi sugli angoli delle carte quando si girano (spigoli del bordo più scuri e senza sporgenze).

## 29 ottobre 2026 (bis)
- Spessore delle carte leggermente aumentato (viewer 2,2 px, mazzo 2,4 px per carta).

## 29 ottobre 2026
- Barra di stato dell'iPhone ora sopra lo sfondo dell'app (niente più fascia di colore diverso nelle schermate bustina, mazzo e riepilogo); se non cambia, ricarica l'app dalla home o riaggiungila.
- Bustina: solo fronte (niente lati/retro/pezzi bianchi). Il raggio azzurro del taglio compare solo dopo il tocco, con una luce più visibile che scorre da sinistra a destra. Tolti pallini e anello all'apertura e sulle holo.
- Dalla scelta bustina la bustina scelta si sposta e ingrandisce fino alla scena, senza stacchi.
- Riepilogo «Carte ottenute»: sfondo luminoso come la scena, dissolvenza dall'ultima carta, titolo in linea con la X, carte più grandi, costruito in anticipo per aprirsi subito.
- Spessore delle carte senza sfarfallio (colori fissi invece di filtri).
- Titoli «Collezione» e «Gioco» al posto di CardDex negli album; home senza luci colorate, pulsanti centrati, icone in stile vetro come le altre e testi su una riga.
- Testi bilanciati per evitare una sola parola a capo.

## 28 ottobre 2026 (tarda sera)
- Spessore reale della carta anche nel visualizzatore (Collezione e Gioco): bordi sottili e angoli arrotondati quando la ruoti; tutti gli effetti restano uguali.

## 28 ottobre 2026 (notte)
- Home: casetta anche entrando da Collezione (prima mancava) e titolo centrato; home ridisegnata con icone nello stile dell'app e testo «Il tuo album personale, carta per carta».
- Scelta bustina con lo stesso sfondo luminoso del taglio.
- Bustina non più ruotabile: si tocca per avvicinarla. Il fascio azzurro di taglio ora ha una luce che scorre da sinistra a destra con dissolvenza.
- Etichetta «NUOVA!» (senza stellina) più in alto sopra la carta.
- Immagini: se una carta non carica in alta qualità prova in bassa e poi in PNG prima del segnaposto (es. Energia Combattimento).
- Riepilogo: carte dimensionate per stare tutte in altezza.
- Menu ⋯ aperto dal riepilogo ora compare sopra la carta.

## 28 ottobre 2026 (sera)
- Bustina: tolti i cloni in cerchio, appare solo quella scelta. Rifatta più semplice e pulita (fronte, retro e bordo sottilissimo come in Pocket); di lato diventa una linea sottile.
- Taglio: al posto del pallino rosa c'è una lama luminosa che scorre sulla linea e la striscia in alto si solleva mentre tagli.
- Niente casetta mentre sbusti: la X porta al riepilogo delle carte di quella bustina.
- Etichetta «NUOVA»/«2x» ferma e con dissolvenza: sparisce appena inizi a trascinare la carta, torna se la riporti al suo posto, e quella della carta sotto compare solo a carta completamente visibile.
- Tolto lo «zoommino» nel passaggio tra le carte del mazzo.
- Carta holo: effetto di festa (raggi, riflesso arcobaleno, scintille, vibrazione) appena è scoperta del tutto.
- Caricamenti più veloci: le carte della bustina vengono pescate e precaricate quando scegli la bustina.
- Riepilogo a 3 colonne; toccando una carta si apre nel visualizzatore.
- Lati delle carte del mazzo più puliti e morbidi.
- Titolo «CardDex» centrato (con «Gioco» accanto in modalità Gioco), casetta a sinistra in stile vetro come gli altri pulsanti (anche in Collezione); tolto «Torna alla home» dal menu dei tre puntini.

## 28 ottobre 2026
- Apertura bustina in stile Pocket: scena luminosa con pavimento lucido e riflessi, anello di bustine dietro, scintille, la bustina cade dall'alto e si fa girare (con inerzia). Toccandola si avvicina e compare la linea luminosa azzurra: trascinando il dito lungo la linea diventa rosa, poi lampo, anello dorato e la saldatura vola via.
- Pulsante casetta per tornare alla home: in alto a sinistra nella schermata bustine e a sinistra del titolo nell'album (Collezione e Gioco). «Cambia bustina» è passato sotto la bustina.

## 27 ottobre 2026
- Bustina: rifatta come sacchetto curvo, sottile alle saldature e bombato al centro; di lato si vede lo spessore vero. All'apertura il taglio stacca la saldatura e parte un lampo con raggi e scintille (dorati se c'è una holo).
- Mazzo: spessore reale di una carta (circa 0,3 mm in scala) con le carte ben distinte di lato e angoli arrotondati; l'apertura del mazzo ha un'entrata con rimbalzo.
- Etichette: «NUOVA» (dorata con stellina) e «2x» in stile album, più in alto sopra la carta.
- Bustine: l'etichetta «NUOVA» / «×N» sta fuori dalla carta, centrata in alto.
- Bustina: niente più lati a scatola; ora è un sacchetto bombato (strati con il contorno vero), con riflesso lucido che passa, leggera fluttuazione e lampo al taglio.
- Mazzo: ogni carta è distinta e con gli angoli arrotondati (prima erano lati squadrati e carte fuse).
- Mazzo delle bustine: rotazione solo orizzontale (l'album resta com'era); si cambia carta con lo swipe su o giù, anche lento: la carta segue il dito e lascia intravedere quella sotto, e se lasci a metà torna al suo posto.
- Bustine: ora sono le vere bustine del Set Base (Blastoise, Charizard, Venusaur) con il retro vero. Quando tocchi il pacchetto scegli quale aprire (il contenuto non cambia); il tasto «Cambia» permette di tornare alla scelta. Corretto anche il retro, che non si vedeva ruotando la bustina.
- Gioco: bustine illimitate per le prove (da disattivare poi con PKTEST=false).
- Bustine: le carte si girano e tornano a posto come nelle carte aperte dell'album, e si cambia carta solo con swipe su o giù; il mazzetto ha lo spessore delle carte rimaste (si vede dai lati) e sotto non si vedono le carte successive.
- Bustine: la bustina ha spessore e un effetto «piena»; ogni carta ha il suo sfondo del colore del tipo con dissolvenza al cambio, e le holo hanno l'effetto holo sia nello sfondo sia sull'illustrazione.
- Home all'apertura: scegli «Collezione» (il tuo album di sempre) oppure «Gioco».
- Gioco (prova con il Set Base): stesso album ma tutto da riempire; una bustina al giorno, che si accumulano; la bustina si ruota in 3D, si taglia col dito, le 11 carte si scorrono una a una (energia, 6 comuni, 3 non comuni, rara/holo per ultima, holo circa 1 volta su 3). Le carte vanno automaticamente nell'album di gioco, i doppioni aumentano le copie.
- Nel menu ••• c'è «Torna alla home».
- Dettagli e note: il pannello compare in basso come gli altri menu e si alza sopra la tastiera quando scrivi.
- Dettagli e note: i tasti Salva e Annulla restano sempre visibili (i campi scorrono), e si può chiudere toccando fuori dal pannello.
- Dettagli carta: nel menu della carta «Dettagli e note» con copie (1x di default), lingua (italiano di default), stato, edizione, valutazione, prezzo, data e note; riepilogo sotto il titolo e badge «2x» sulle copie multiple.
- Ricerca: «2x» trova le carte con almeno due copie; anche lingua, stato, «prima edizione», shadowless, valutata.
- Il menu a tre puntini della carta aperta contiene ora tutte le opzioni della pressione lunga (più Condividi), e la pressione lunga funziona anche a carta aperta.
- Widget: carta un po' più grande, con margine ridotto.
- Widget: una carta al giorno (cambia a mezzanotte), con margine e sfondo del colore del tipo (holo con fasce arcobaleno e brillantini). Serve rifare l'esportazione dal menu •••.
- Widget: nel menu ••• c'è «Esporta carte per il widget»; in widget/carddex-widget.js c'è lo script per l'app Scriptable che mostra una carta ottenuta a caso.
- App vera: ora è installabile (manifest, icone) e funziona anche senza rete grazie a un service worker; le immagini delle carte restano salvate dopo la prima visualizzazione. Si aggiorna comunque da sola quando c'è rete.
- Condividi: ora è nel menu a tre puntini (il menu si apre sopra la carta), con voci «Immagine completa» e «Solo carta»; lo sfondo holo viene esportato.
- Ricerca: «holo» mostra solo le carte davvero holo; «e» combina i criteri (veleno e sugimori), «o» li unisce (veleno o sugimori). Campo rinominato «Effettua una ricerca», senza suggerimento.
- Nuovo pulsante «Condividi» nella carta aperta: esporta un'immagine completa (sfondo colorato + scritte) oppure solo la carta, con gli effetti holo e riflesso.
- Gesti: la carta aperta si chiude scorrendo verso l'alto o il basso; doppio tocco per lo schermo intero.
- Ricerca estesa: oltre al nome, accetta tipo, rarità (comune/non comune/rara), holo, illustratore (es. «sugimori») e numero Pokédex.
- Rarità e illustratore ora sono dati offline, senza attese di rete.

- Hitmontop: tolto il ritaglio holo della miniatura (non ha miniatura di evoluzione).
- Schermo intero: niente più giri a vuoto se avevi girato la carta più volte (gira solo se era sul retro).
- Carta aperta: zoom temporaneo pizzicando con due dita (non a schermo intero); al rilascio la carta torna a posto.
- Holo: ritaglio del badge del Pokémon base tracciato automaticamente pixel per pixel sui tuoi screenshot (segue anche le punte della stella nei set Base/Jungle/Fossil/Rocket e il cerchio dei Neo); lo stesso contorno vale per il buco nel riflesso di luce.
- Versi: audio in modalità «ambient» (segue l'interruttore silenzioso dell'iPhone) e tolto lo sblocco che poteva forzare l'audio anche col silenzioso; con versi disattivati non parte nulla.
- Holo: trovata la causa del rettangolo sopra la miniatura (era il buco nel riflesso di luce): ora ha la stessa forma del ritaglio. Ritaglio misurato sulle carte vere.
- Holo: riquadro dell'effetto allargato di un soffio verso l'esterno per assorbire piccole differenze tra carte.
- Holo: ritaglio della miniatura del Pokémon base rifatto misurando le carte vere (Base/Jungle/Fossil/Rocket e Neo); in più la miniatura viene ridisegnata sopra l'effetto, così non si vede più il rettangolo quando la carta è inclinata.
- Sfondo holo: compare e scompare con dissolvenza quando scorri tra carte holo e normali.
- Carta aperta: lo sfondo cambia con una dissolvenza morbida (circa mezzo secondo) quando scorri da una carta all'altra, sia per le Topps sia per le carte TCG.
- Topps: tolta la texture ripetuta dallo sfondo (creava righe/divisioni); resta lo sfondo sfocato della carta.
- Topps: immagini salvate in modo permanente nella memoria dell'app (se il sito lo permette), così alle aperture successive non si riscaricano; altrimenti resta la cache normale.
- Topps: il precaricamento parte subito all'avvio dell'app (prima le carte ottenute, poi le altre), 4 scaricamenti in parallelo.
- Topps: sfondo della carta aperta più immediato (usa la miniatura già in memoria) e base neutra al posto del colore dei tipi TCG.
- Versi più affidabili: audio sbloccato al primo tocco, versi delle carte vicine caricati in anticipo, doppia sorgente scaricata in parallelo.
- Topps più veloci: immagini piccole e grandi precaricate in background, anteprima subito visibile mentre arriva quella grande.
- Luce in movimento: sempre spenta all'apertura dell'app; all'attivazione chiede il permesso e avvisa se negato o se non arrivano dati dai sensori.
- Logo Promo ora in stile con gli altri loghi dei set (sagoma monocromatica, stessa dimensione e colore del testo).
- Carte promo: riga «simbolo Promo · numero (se presente) · Holo (se holo)».
- Simboli di rarità (cerchio, rombo, stella) disegnati con la stessa dimensione, nel colore del testo e allineati ad esso.
- Carte promo: simbolo stella Promo + «Promo» al posto del simbolo di rarità (Mew antico mostra «Promo Holo»).
- Carta aperta: sotto il nome ora c'è «set · numero · simbolo rarità (● comune, ◆ non comune, ★ rara) + Holo». La rarità viene letta da tcgdex alla prima apertura di ogni carta e poi salvata sul telefono.
- "Non ottenute" rinominato in "Mancanti" (filtro, titolo e messaggio di conferma).
- Topps: lo sfondo dietro la carta aperta è ora la grafica della carta stessa, ingrandita e sfocata, che continua oltre i bordi (colori e disegni propri di ogni carta).
- Luce in movimento più fluida con il telefono in verticale (calcolo basato sulla gravità + smussatura dei movimenti).
- Mew antico: effetto holo su tutta la carta leggermente più intenso (luci delle carte normali invariate).
- Auto-aggiornamento: all'apertura e quando torni sull'app, controlla se c'è una versione nuova e si ricarica da sola (se non hai una carta aperta).
- Carta aperta: aggiunto un angolo leggermente stondato (minimo) su tutte le carte.
- Carta aperta: niente più ritaglio sugli angoli, si vedono quelli originali dell'immagine della carta (Topps mantengono un angolo arrotondato).
- Carta aperta e schermo intero: angoli più fedeli alla carta reale (raggio calibrato, bordo completo visibile). Le pagine dell'album restano invariate.- Carta aperta: bottone schermo intero (sfondo nero, carta a tutta larghezza, rotazione col dito disattivata, luce col movimento attiva)
- Orizzontale: la pagina che lasci non sparisce più nel nero, resta visibile finché la nuova non è arrivata sopra
- Fix: in verticale mancava un pezzo di pagina a destra mentre sfogli
- Fix: in orizzontale il colore delle pagine in arrivo non cambia più a giro finito
- Trasparente chiaro: la pagina che gira ora è una luce diffusa che sbiadisce le carte sotto (invece del velo opaco)
- Fix: il colore della pagina non cambia più appena la giri (la pagina successiva non traspare più da sotto)
- Trasparente chiaro: pagina che gira più opaca sopra l'altra
- Fix: carte Neo schiacciate e non muovibili da aperte
- Trasparente chiaro: un po' più opaco
- Stili pagina: "Trasparente scuro" primo e predefinito, "Trasparente" chiaro secondo; bordi tasche sottili; alone dalle carte stesse; ombre di piega leggere
- Holo ritagliato esattamente sul riquadro dell'illustrazione (misurato sugli screenshot, Base e Neo)
- Riflesso bianco più tenue sulle carte holo, con maschera allineata

## 26 ottobre 2026
- Holo: brillantini fermi con riflessi che cambiano, velo arcobaleno leggero, anche sullo sfondo
- Sfondo carta aperta in base al tipo; Topps: colore e trama dal bordo della carta
- Menu Stile (pennello): versi, luce in movimento, colore pagine per collezione
- Animazione di apertura carta e scorrimento tra carte
- Luce in movimento solo col telefono, spenta di default; versi che rispettano il silenzioso
- Barra in basso più alta; carte non ottenute più scure
- **v246** · Album Bustine riorganizzato: un set completo per pillola, in ordine di uscita, raggruppati per serie (Originale, Neo, EX) con Topps in fondo; carte mancanti dei set Neo/EX aggiunte; nomi italiani anche per Deoxys. Album personale invariato. Ripiego: v245.
- **v247** · Album personalizzati: pillola «+» per crearne di nuovi scegliendo i set (set interi, in ordine di uscita e per numero); pressione lunga su una pillola per modificare nome/set o eliminare; menu «Ordine e opzioni» nel filtro (Numero, Pokédex, ordini custom, una carta per Pokémon sì/no con annulla, addestramento ed energie mostrati/nascosti); i tuoi 5 album esistenti diventano album modificabili con il tuo ordine attuale salvato come custom; backup include gli album. Corretto: nel Gioco le carte holo/non-holo gemelle restano separate anche riaprendo l'app dal Gioco. Ripiego: v246.
- **v248** · Barra in basso: Bustine · Personali · Pokédex · Impostazioni (l'icona personale passa in barra). L'album delle bustine si apre dal pulsante libro nella schermata Bustine; nell'album bustine il pulsante in alto a sinistra torna alla scelta bustina. Nuova vista Pokédex 1–386 per generazione, con selettore Personale · Bustine · Tutti, filtro Tutti/Ottenuti/Mancanti e scheda per Pokémon (carte per set e album, verso). Ripiego: v247.
- **v249** · All'apertura l'app parte sempre dalla pagina principale Bustine (con la voce Bustine attiva), anche se l'ultima volta eri in un album. Corretto un errore JS nel precaricamento Topps al cambio modalità. Ripiego: v248.
- **v250** · Pokédex: sotto ogni carta i simboli dei set disponibili (in ordine di set, più chiari se già ottenuti); barra in alto con contatore, filtro e lente come nell'album (filtri: Tutti/Ottenuti/Mancanti e fonte Personale/Bustine/Entrambi; la ricerca usa le stesse regole dell'album); un tocco apre la carta con effetti e schermo intero (scorri per le altre ottenute), doppio tocco tenuto mostra le carte disponibili di quel Pokémon. Ripiego: v249.
- **v251** · Pokédex: ripristinati numero e nome sotto le carte; il contatore 2x/3x dentro la carta è sostituito dai simboli dei soli set di cui hai quel Pokémon. Ripiego: v250.
- **v252** · Pokédex: pastiglie Kanto · Johto · Hoenn nella stessa posizione e con lo stesso stile di quelle degli album; un tocco porta alla prima carta di quella generazione in cima, scorrendo a mano la pastiglia si seleziona quando la sua prima carta arriva in cima. Tolte le etichette di sezione. Ripiego: v251.
- **v253** · Pokédex: simboli set in nero senza sfondo; segno ♀/♂ riallineato al nome (Nidoran) ovunque. Ripiego: v252.
- **v254** · Pokédex: pillole regioni selezionate come negli album (testo blu), contatore centrato, doppio tap / pressione lunga sulla miniatura apre la lista carte (il tap fantasma chiudeva il foglio). Ripiego: v253.
- **v255** · Pokédex: ripristinati i divisori con il nome della regione all’inizio di ogni sezione. Ripiego: v254.
- **v256** · Titoli di pagina (Collezione, Album, Bustine, Pokédex) come Impostazioni; barra: Collezione · Bustine · Pokédex · Impostazioni, apertura su Collezione; Pokédex: etichetta sopra la carta, regioni fisse con conteggio, niente simboli set, Topps escluse. Ripiego: v255.
- **v257** · Pokédex: esclusa davvero la serie Topps (prima per errore era esclusa Neo Destiny). Ripiego: v256.
- **v258** · Pokédex: i set Neo non contano i Pokémon di Kanto; i set EX non contano quelli di Kanto e Johto. Ripiego: v257.
- **v259** · Set di una generazione senza Pokémon delle precedenti ovunque (Neo senza Kanto, EX senza Kanto/Johto); le carte già possedute vengono messe da parte (carddex_hidx), non cancellate. Ripiego: v258.
- **v260** · Bustine Giungla e Fossile (grafica provvisoria generata), scelta del set con pillole per serie, pool giornaliero unico (3 al giorno, ora illimitate in prova), etichette serie su due righe, tolta la scritta del set sopra le bustine. Ripiego: v259.
- **v261** · fascia che tagliava i simboli dei set nelle Bustine (padding della riga). Ripiego: v260.
- **v262** · doppie: lo scambio ora vede tutti i set (Giungla e Fossile prima no), pagina unica divisa per set con titolo fisso, indicatore quantità nell'Album. Ripiego: v261.
- **v263** · immagini reali delle bustine Giungla (Wigglytuff, Scyther, Flareon) e Fossile (Lapras, Aerodactyl, Zapdos), Fossile schiarite. Ripiego: v262.
- **v264** · luminosità delle tre bustine Fossile resa uguale. Ripiego: v263.
- **v265** · "Vai all'album" e icona album dalle Bustine aprono l'album del set della bustina appena aperta. Ripiego: v264.
- **v266** · scambio doppie con codici (scheda Scambia nella pagina Doppie): stessa rarità, solo carte bustine, offerta→risposta→ricevuta. Ripiego: v265.
- **v267** · pagina Doppie: numeri del footer allineati a sinistra con le etichette, Ricevi/Offri, pulsante blu uguale in Converti e Scambia. Ripiego: v266.
- **v268** · nomi sotto le bustine dritti e allineati; ordine Set Base Venusaur · Charizard · Blastoise. Ripiego: v267.
- **v269** · bustine (grafica generata) per Team Rocket, Gym Heroes, Gym Challenge e i 4 Neo; Gym Heroes e Gym Challenge aggiunti come set dell'Album (non in Collezione né Pokédex). Ripiego: v268.
- **v270** · icone dei set Gym Heroes e Gym Challenge (file forniti). Ripiego: v269.
- **v271** · energia nelle bustine Gym Heroes/Challenge, 20 Pokédollari per bustina + "Apri ora", tetto 6 bustine accumulabili, set a blocchi (sblocco al 80%), apertura multipla ×1/×2/×3 con riepilogo unico. Ripiego: v270.
- **v272** · bustine Hoenn (EX Rubino e Zaffiro, Tempesta di Sabbia, Drago, Leggende Nascoste): 9 carte, blocco 4 (sblocco al 80% del blocco 3), grafica provvisoria. Ripiego: v271.
- **v273** · riepilogo con più bustine: carte alla larghezza solita e pagina scorrevole. Ripiego: v272.
- **v274** · conversione Pokédollari: il popup si trasforma in "+1 bustina" con tasto "Apri ora" (stessa dimensione). Ripiego: v273.
- **v275** · calcolo copertura blocchi in cache (meno lavoro nel disegnare le pillole). Ripiego: v274.
- **v276** · nuovo album Promo (prime 49 carte Wizards Black Star Promos, solo album bustine, in fondo dopo Hoenn; ancora non ottenibili). Ripiego: v275.
- **v277** · bustine reali Team Rocket, Gym Heroes, Gym Challenge (4 per set, luminosità allineata ai set esistenti). Ripiego: v276.
- **v278** · bustine reali Neo (Genesis, Discovery, Revelation, Destiny: 4 per set), ritagliate/raddrizzate; luminosità riallineata su Rocket, Gym e Neo. Ripiego: v277.
- **v279** · Neo Genesis: Meganium raddrizzato (prospettiva), Meganium e Lugia portati a vivacità/luminosità di Typhlosion e Feraligatr. Ripiego: v278.
- **v280** · Bustine: nuova pagina "Scegli la tua bustina" a carosello perpetuo (bustina a grandezza intera, nome del set sotto), pagina "Apri bustina" con pulsante Apri + ×N (massimo apribile). Ripiego: v279.
- **v281** · Bustine: nomi Jungle/Fossil; "×N" bianco circolare con bordo blu; fix pulsanti rimasti tornando a Scegli; bustine più piccole nel carosello (vicine tagliate a metà) con ingrandimento animato; fix flash bustina nelle aperture in serie; pillole set tutte cerchi uguali; titolo = nome del set, nome della bustina sotto ciascuna. Ripiego: v280.
- **v282** · Bustine: "Apri ×1", tolto testo "Apri bustina", scelta più morbida con bustine laterali che escono, nomi sopra le bustine, carosello a inerzia (fling), pillole composte della Collezione e Pokédex tornate a pillola, divisori tra gruppi di set (bustine e album), taglio della bustina regolare. Ripiego: v281.
- **v283** · Doppie: titolo grande a sinistra con Converti/Scambia sulla stessa riga; titoli delle pagine principali allineati al margine sinistro; Pokédex: miniature come in Doppie con divisori orizzontali e righe più vicine; tenendo premuta una carta posseduta nell’elenco si sceglie la carta mostrata nel Pokédex. Ripiego: v282.
- **v284** · Bustine: carosello meno sensibile (inerzia solo da forza maggiore, passaggio alla successiva più facile); X di uscita subito visibile; nome del set in maiuscolo centrato tra pillole e nome bustina; tolta la maschera ellittica sulle pillole; divisori tra serie con lo stesso spazio in Album e Bustine. Ripiego: v283.
- **v285** · Pokédex: popup di scelta carta sopra le miniature (miniatura evidenziata), spazi uguali carta/linea/nome, scorrimento sotto titoli regione e pillole (senza fondo), conteggio nelle pillole delle regioni; icona Promo più grande e centrata. Ripiego: v284.
- **v286** · Pokédex: titoli regione a sinistra e non più fissi; scelta carta Pokédex con foglio sovrapposto alle miniature (restano visibili e evidenziate); carosello meno sensibile, rotazione più veloce solo con colpo forte; carta a tutto schermo a dimensione reale (max 380px); titolo e info della carta allineati ai tasti, a capo solo se serve. Ripiego: v285.
- **v287** · Bustine: nome set in grassetto + completamento, ultima pillola allineata al margine, pillole allineate all'album; Pokédex: miniatura scelta non sparisce più + contorno su quella mostrata; "+" circolare; riga nome set + completamento in Collezione/Album; rinomina album modifica il nome attuale; Missioni (prima pagina) in Bustine; Doppie: nomi set scorrevoli. Ripiego: v286.
- **v288** · Rinomina album: nome intero prefilled, il nome personalizzato compare sopra le pagine; tolto il completamento accanto al numero pagina; spazi uguali fine pagina/numero/slider/menu; Missioni: pillola 44px, stile uniformato, si chiude dal menu; menu in basso fisso in Pokédex/Impostazioni; Pokédex: carte scorrono dietro titolo e menu; cornice blu sulla carta mostrata. Ripiego: v287.
- **v289** · Collezione: tolti i nomi testuali dalle pillole dei set (restano solo i simboli; il nome è sopra le pagine). Ripiego: v288.
- **v290** · Collezione: "+" più grande (icona 22px) nel cerchio. Ripiego: v289.
- **v291** · Apri ×1: larghezza adattata al testo, gruppo centrato. Ripiego: v290.
- **v292** · Ambienti Dev/App: Dev = dati attuali, 6 bustine fisse (non scendono), 1000 Pokédollari, set sbloccati; App = chiavi proprie (parte da zero), limiti normali. Interruttore in Impostazioni > Sviluppo (si attiva con 7 tocchi sul titolo Impostazioni). Collezioni comuni. Ripiego: v291.
- **v293** · Dev e App totalmente separate: App = collezioni e dati attuali (gioco da zero), Dev = copia iniziale delle collezioni (poi indipendente) + dati di gioco di prova; foto separate. Impostazioni: solo le due opzioni. Ripiego: v292.
- **v294** · Set bloccati: ingrigiti senza lucchetto, messaggio rivisto, ingrigiti anche in Album bustine (selezionabili); cambio Dev/App resta in Impostazioni; prima missione Maestro di Kanto (150 Pokémon → Mew Antico in Pokédex e Promo #0); etichetta serie allineata a sinistra; Pokédex: dissolvenza sotto la fascia alta; riepilogo bustine: animazione carte nuove verso il Pokédex. Ripiego: v293.
- **v295** · Pokédex: dissolvenza più dolce (fino a fine pillole); missioni solo su dati bustine; avviso set bloccato con "!"; ricompensa missione nascosta fino al riscatto; animazione carte nuove verso il Pokédex alla chiusura (X) del riepilogo, in ordine di Pokédex. Ripiego: v294.
- **v296** · Avviso blu con "!"; Pokédex: Pokémon mancanti mostrano cornice carta + artwork ufficiale in bianco e nero; animazione Pokédex basata sui Pokémon nuovi del Pokédex delle bustine; tolta etichetta DEV (puntino sull'icona Impostazioni); conversione: "+1" con simbolo bustina. Ripiego: v295.
- **v297** · Pokédex: contorni dei Pokémon mancanti grigi; animazione nuova: dal riepilogo (X) le carte dei Pokémon nuovi si raccolgono rimpicciolendosi nell'icona Pokédex, il numerino resta finché non apri il Pokédex, poi le carte volano nei posti vuoti; conversione bustina: icona senza sfondo, senza "+" e con contorno chiuso. Ripiego: v296.
- **v298** · Icona bustina (conversione, menu in basso, contatore, home): stesso spessore e ingombro, con una linea sopra e una sotto a simulare le estremità argentate. Ripiego: v297.
- **v299** · Animazione riepilogo: le carte in volo mantengono forma e grafica (prima si deformavano) e il volo verso Pokédex è più lungo e visibile; aprendo il Pokédex con carte nuove la vista parte già sulla prima carta da inserire. Ripiego: v298.
- **v300** · Icona bustina rifatta ovunque, senza "+": sagoma da bustina con estremità zigrinate (stesso tratto e ingombro di prima). Ripiego: v299.
- **v301** · Pokédex, segnaposto: cornice esterna un filo più sottile, cornice illustrazione un filo più spessa, area carta con leggerissimo grigio e finestra illustrazione bianca. Ripiego: v300.
- **v302** · Conversione Pokédollari: icona bustina accanto a "+1" allineata a base e altezza delle cifre. Ripiego: v301.
- **v303** · Animazione Pokédex: la carta nuova scende nel suo spazio dall'alto, come nella tasca di un album. Ripiego: v302.
- **v304** · Animazioni carte verso il Pokédex (riepilogo e Pokédex) più lente e fluide. Ripiego: v303.
- **v305** · Pokédex: scroller verticale (compare mentre scorri, sparisce dopo ~1 s, trascinabile); Dev: massimo ×3 bustine insieme; animazione carte nel Pokédex rifatta (entrano dall'alto nella tasca e si fermano esatte, una alla volta); nuove missioni (tutte le illustrazioni Base/Jungle/Fossil → Jigglypuff promo 7, 10 bustine → Meowth promo 10, 20 Pokédollari guadagnati → Meowth Team Rocket promo, scambio Pokédollari→bustina → Dark Persian promo); Mew Antico sempre come carta 0 dell'album Promo. Ripiego: v304.
- **v306** · Scroller Pokédex: corretto lo scatto al tocco (una regola CSS esterna spostava la maniglia); si afferra solo la maniglia e segue il dito esattamente. Ripiego: v305.
- **v307** · Missioni: Meowth promo 10 → una bustina aperta in 10 giorni diversi; Meowth Team Rocket → 60 Pokédollari guadagnati; Dark Persian → 3 bustine ottenute scambiando Pokédollari. Ripiego: v306.
- **v308** · Scroller Pokédex: centrato nel margine tra carte e bordo schermo, sia a riposo sia premuto (si allarga restando centrato). Ripiego: v307.
- **v309** · Animazione carte nel Pokédex rifatta: la carta scende dall'alto direttamente nel suo spazio (stesso riquadro, quindi si ferma esatta), più veloce (0,65 s), si aspetta la fine dello scorrimento prima di ogni carta così si vedono tutte. Ripiego: v308.
- **v310** · Animazione Pokédex: la carta parte da un filo più in alto; appena entra nello spazio fa un piccolo "assestamento" (scala 1,045→1) e un riflesso di luce che attraversa la carta. Ripiego: v309.
- **v311** · Flash di luce dietro la carta quando entra nel Pokédex; icona bustina con estremità leggermente più larghe; pallino Dev → pillola arancione "DEV"; missioni: anteprima grigia, carta allineata al titolo, "Nome – Promo N", completate in fondo in ordine cronologico, Mew segreto con carta misteriosa; Mew Antico sempre prima carta Promo (anche su salvataggi esistenti); album Promo in App: carte non ottenute = carta misteriosa (in Dev restano grigie); Dev: missione di prova (3 tocchi, premio Bulbasaur di prova in fondo ai Promo, si rigenera con 3 tocchi). Ripiego: v310.
- **v340** · Anti-blocco: se una transizione fallisce non resta più il velo fisso (si toglie da solo, al massimo dopo 2 secondi); ogni errore compare in un avviso rosso e si può copiare da Impostazioni › Diagnostica; se un avvio non arriva in fondo, il successivo parte senza le code in sospeso (animazioni carte) e lo segnala; errori d'avvio non più silenziosi. Ripiego: v339.
- **v339** · Bacheche: terza voce nella pagina Album (icona teca). Fino a 3 bacheche, con (+) per crearne; scelta di origine (Album bustine oppure un album della Collezione, mai mischiate), dimensione (singola/doppia/tripla), stile (Vetro, Legno, Museo) e nome. Si trascina per inclinare la teca (riflessi di vetro e holo che seguono l'inclinazione e, con Effetti di luce, il giroscopio). Tocco su slot vuoto = sceglie carta; tocco su carta = apre; tenuto = sostituisci/rimuovi; menu ⋯ = nome e stile / elimina. Incluse nel backup. Ripiego: v338.
- **v338** · Animazioni bustina: rara non holo = alone azzurro, anello e pochi scintillii con suono semplice; holo = lampo dorato, raggi rotanti, tre onde, 34 scintille e carta che pulsa con suono più ricco. Partono subito alla comparsa della carta (nessuna attesa) e spariscono se passi alla carta dopo. Ripiego: v337.
- **v337** · Effetti sonori sintetizzati (12 suoni, nessun file audio, seguono l'interruttore Effetti sonori e il silenzioso): strappo bustina, scorrimento carte, NUOVA!, rara, holo, carta che si posiziona (Album e Pokédex), pagina girata, carta ottenuta, cuore, conversione Pokédollari. Cuore preferito pieno bianco (non rosso). Ripiego: v336.
- **v336** · Preferiti: cuore (tondo, a sinistra di schermo intero e chiudi) nella carta aperta e a schermo intero, pieno e rosso se preferita; cuoricino in alto a sinistra sullo slot; filtro "Preferite" negli album (non nel Pokédex). Ripiego: v335.
- **v335** · FIX CRITICO: con carte in attesa di entrare nell'album, riaprendo l'app lo script andava in errore all'avvio (variabili dichiarate troppo tardi) e restava la pagina vuota. Dichiarazioni spostate prima del primo disegno. Ripiego: v332 (v333/v334 hanno il difetto).
- **v334** · Animazione album: toccando il tab di un set con badge parte sempre, anche se un'altra animazione è in corso (attende la fine); il tocco sui tab non salta più l'animazione. Ripiego: v333.
- **v333** · Riepilogo bustine: tutte le carte volano verso l'icona Album (non più Pokédex); numerino carte nuove su Album (menu), su "Album bustine" (selezione) e su ogni set; entrando nell'Album con carte nuove si apre il primo set (ordine di uscita) a pagina 1, si saltano le pagine senza novità e ogni carta scende dall'alto prendendo il posto di quella in bianco e nero (numerino che scende); gli altri set con numerino partono al tocco; un tocco salta; uscendo a metà restano in sospeso. Pokédex invariato (animazione all'apertura). Ripiego: v332.
- **v332** · Pokédex: silhouette dello stesso grigio dei bordi/"?"; via le linee orizzontali tra le righe e righe più vicine (da 14px a 9px). Ripiego: v331.
- **v331** · Carte nascoste (album Promo e Mew Antico in missione) identiche a quelle del Pokédex: causa della differenza era la regola `.msi i` (barretta di progresso) applicata al bordo interno; sfondo/anello/angoli ora gli stessi. Ripiego: v330.
- **v330** · Carte nascoste: via i puntini; "?" più grande e dello stesso colore dei bordi; bordi proporzionali alla dimensione (Mew Antico in missione identico a quelle del Pokédex, con anello esterno). Ripiego: v329.
- **v329** · Carte nascoste (Mew Antico in missione e promo non ancora prese): stessa grafica delle carte nascoste del Pokédex, con icona "?" nello spazio illustrazione; effetti di luce (stelline e riflesso) mantenuti. Ripiego: v328.
- **v328** · Pokédex: Pokémon mancanti = silhouette (stessa immagine, filtro CSS grigio diverso per Classica/Scura) e nome "???" che diventa il nome quando la carta atterra. Precaricamento immagini solo per i Pokémon non posseduti. Ripiego: v327.
- **v327** · Popup bustine: barra di nuovo sottile (8px); lo slash di N/6 ora alto quanto le cifre. Ripiego: v326.
- **v326** · Barra bustine più alta (18px, come il testo). Ripiego: v325.
- **v325** · Popup bustine: barra unica con sottili divisioni (mask trasparente) invece di 6 segmenti separati. Ripiego: v324.
- **v324** · Popup bustine: barra a 6 tacche = bustine disponibili (piena da 6/6 in su), non più il tempo. Ripiego: v323.
- **v323** · Bustine: contatore unico N/6 (può superare 6 con le conversioni), a mezzanotte +3 solo sotto 6 (tetto 6), da 6 in su "Limite raggiunto"; popup mostra N/6 e "Nuove bustine tra…"; bonus esistenti migrati nel contatore. Ripiego: v322.
- **v322** · Fix "Nuova!/Nuovo Pokémon" falsi: le carte di gruppo (collezione una-per-Pokémon) finivano nei pool delle bustine e non venivano salvate; ora escluse e pkAdd risolve anche gli slot di gruppo. Badge Pokédex subito visibile dopo riepilogo → Album/Apri un'altra. Atterraggio carta nel Pokédex più lento. Ripiego: v321.
- **v321** · Pokédex scuro: tab Kanto/Johto/Hoenn opachi (niente effetto doppio con le carte sotto); finestra illustrazione delle carte mancanti nera. Ripiego: v320.
- **v320** · Riepilogo bustine: «Vai all’album» e «Apri un’altra» ora fanno prima l’animazione delle carte nel Pokédex (con numerino) e poi aprono la pagina scelta; filtri Pokédex: ordine Album · Collezione · Entrambi, default Album. Ripiego: v319.
- **v319** · Pokédex dal riepilogo (tap sul numerino): riparte sempre dall’alto, anche se era rimasto scrollato (reset esplicito prima del riempimento). Ripiego: v318.
- **v318** · Album: da altre pagine il tasto riporta esattamente dov’eri (set e pagina); secondo tocco → scelta modalità, e la scelta riparte dalla prima pagina del primo album; primo avvio sulla scelta. «20 ₽ → +1 bustina»: numeri e icone alla stessa altezza, spazi uguali. Ripiego: v317.
- **v317** · Pokédex: si apre sempre dall’alto e, con carte nuove, scorre velocemente fino alla prima e poi scende; Album nel menu porta sempre alla scelta; icone della scelta in cerchio (stessi spessori/dimensioni del menu); carta aperta da missione senza menu; testi Doppie: «20 ₽ → +1 bustina» (anche nel popup conversione), «Si convertono solo le doppie», «Solo doppie». Ripiego: v316.
- **v316** · Doppie: via il titolo, switch Converti/Scambia centrato (alto come la X), testo di modalità con (i) e pop-up informativi; Missioni: nome carta sempre allineato, scroll mantenuto al tocco, testi toast; «Dark X» ovunque; Bulbasaur prova con sfondo verde; «NUOVO POKÉMON!» maiuscolo. Ripiego: v315.
- **v315** · Missioni: testi accorciati (non troncati), spunta blu anche nella missione Dev, riscatto apre la carta e poi toast; Pokédex: precarico in background di anteprime e carte, coda e contatore coerenti, filtro azzerato durante il riempimento; riepilogo: simbolo Pokédex in cerchio a destra di NUOVA!, in apertura pillola «Nuovo Pokémon!»; app parte da Bustine, menu: Bustine · Album · Pokédex · Impostazioni; titolo Album allineato. Ripiego: v314.
- **v314** · Menu: «Album» (ex Collezione) apre la scelta Album bustine / Collezione personale; ricliccando in un album torna alla scelta, da altre pagine riapre l’ultima modalità; X rotonda negli album, via l’icona album dalle Bustine; titolo e X fissi nelle Missioni; Pokédex: secondo tap sull’icona → torna in cima; Bustine: secondo tap → Set Base, primo pacchetto. Ripiego: v313.
- **v313** · Missioni completate compatte (spunta blu, testo max 2 righe); nomi italiani (Meowth del Team Rocket…); Pokédex: precarico immagini prima di ogni carta e anteprime più leggere/anticipate; bustine senza doppioni di nome e max 1 Unown; simbolo Pokédex vicino a NUOVA!; Bulbasaur promo in alta definizione; holo promo 9,10,11,13,15,17,24,34,35 (34/35 senza illustrazione e cornice). Ripiego: v312.
- **v312** · FIX avvio da iPhone: v311 si bloccava all'apertura (pagine vuote) perché l'album Promo leggeva `PKDEV` prima della sua definizione quando l'ultima modalità era «Bustine»; ora usa `ENV`. Aggiunto test di avvio `tests/startg.js` (App/Dev × Bustine/Collezione). Ripiego: v310 (v311 difettosa).

## v341
- Album (animazione riempimento): carta ferma in posizione con lo stesso bordo della tasca (niente "sotto la tasca"), luce dorata dietro la carta come nel Pokédex, pagina che si gira (curl + suono) quando si cambia pagina durante l'inserimento.
- Verso del Pokémon anche aprendo la carta promo appena riscattata da missione (precarico + ritentativo); XT (Bulbasaur) ora ha il verso.
- Sbustinare: effetto "Nuova!"/"NUOVO POKÉMON!" dalle scritte (pop, anelli, stelle) insieme al suono, poi il verso; per rare/holo prima effetto+suono, poi il verso.
- Album bustine: set non ancora sbloccati non apribili, stesso messaggio di Bustine.
Ripiego: v340

## v342
- Carta aperta: icone set e simbolo rarità (stella) allineati verticalmente al testo (erano ~1 px più in basso) su tutte le carte.
- EX Deoxys bloccato come gli altri set EX finché non si completa Neo (album e bustine).
Ripiego: v341

## v343
- Album: la carta in arrivo atterrava ~14 px più in basso della tasca (il livello fisso non coincideva con le coordinate): ora si corregge e la segue in tempo reale, quindi si ferma esattamente in posizione.
- Album: durante l'inserimento si salta direttamente alla pagina con la carta nuova (un solo giro di pagina, senza passare dalle pagine intermedie).
- Sbustinare: ordine effetto rara/holo → verso → "Nuova!" (animazione + suono) appena finito il verso.
Ripiego: v342

## v344
- Pokédex: doppio tocco / pressione su Pokémon non registrato non apre più il pop-up miniature; le miniature di carte non ottenute non si aprono (restano ferme); aprendo una carta dal pop-up si scorre poi tra i Pokémon con le carte mostrate nel Pokédex.
- Sbusto: le scritte compaiono subito (stessa velocità di x2/x3), animazione e suono "Nuova" alla fine dopo il verso; "NUOVA!" diventa "NUOVA CARTA!" (solo sbusto) e le due pillole stanno nella larghezza della carta.
- Alone dorato rettangolare (forma della carta) in Album e Pokédex.
- Barra che si abbassava dopo la chiusura del riepilogo: riallineamento ripetuto dopo la chiusura (causa non riprodotta qui).
Ripiego: v343

## v345
- Sbusto: pillola singola come prima; solo con "Nuova carta" + "Nuovo Pokémon" insieme si riducono per stare nella larghezza della carta. Effetto rarità/holo anticipato (~300 ms).
- Album (inserimento carte): il giro di pagina ora mostra sotto direttamente la pagina di destinazione (prima si vedeva la pagina successiva e poi si saltava); vale anche all'indietro.
Ripiego: v344

## v346
- Effetto rarità/holo ancora più anticipato (primo pacchetto 500 ms, carte successive 130 ms).
Ripiego: v345

## v346
- Effetto rarità/holo ancora più anticipato (primo pacchetto 500 ms, carte successive 130 ms).
Ripiego: v345

## v347
- Rara/holo: effetto e suono partono nello stesso istante in cui partirebbe il verso su una carta normale (800 ms primo pacchetto, 190 ms poi), anche se la carta è nuova; poi il verso, poi "Nuova!".
Ripiego: v346

## v348
- Bacheche: titolo come le altre pagine con (x) a destra; bacheche a scorrimento orizzontale (come le bustine) con effetto rotazione, nome e opzioni sotto, pallini; massimo 10 (con slide "+" per crearne una nuova).
- Stili ridisegnati: Vetro (acrilico spesso con fondo scuro e basamento), Legno (cornice in noce, feltro verde, targhetta in ottone), Museo (cornice nera con filetto oro e faro dall'alto); fermacarte sotto ogni carta e ombra a terra.
Ripiego: v347

## v349
- Carta rara/holo aperta da Album o Pokédex: stessa animazione di rarità/holo dello sbusto (senza suono di rarità; c'è il verso del Pokémon). Lo sbusto resta invariato.
Ripiego: v348

## v350
- Bacheche: tolti i fermacarte; di nuovo rotazione/tilt col dito (e luce col movimento del telefono, che nella v348 si era interrotta); si passa da una bacheca all'altra scorrendo in verticale.
- Scelta carta: apre l'album scelto (bustine o la collezione della bacheca), tocchi la carta, conferma "Sì, mettila" e la mette; con bacheca doppia/tripla continua direttamente con gli slot vuoti. Barra "Scegli la carta…" con Annulla.
Ripiego: v349

## v351
- Bustine: con 0 bustine, toccare una bustina (sbiadita) apre lo stesso popup dell'icona bustina in alto (disponibili / prossima ricarica).
Ripiego: v350

## v352
- Bacheche: si passa da una all'altra scorrendo in orizzontale (swipe lungo o veloce); un trascinamento breve ruota la bacheca. Pallini sotto.
Ripiego: v351

## v353
- Bacheche: le carte holo mantengono l'effetto holo (come nella carta aperta), che reagisce a rotazione col dito e movimento del telefono.
Ripiego: v352

## v354
- Bacheche: si cambia bacheca scorrendo orizzontalmente sulla zona in basso (scritte e pallini); il trascinamento sulla bacheca la ruota soltanto.
- Rotazione più corretta: la bacheca ruota come un blocco unico (niente profondità interna che faceva muovere le carte l'una rispetto alle altre), prospettiva più morbida, angoli limitati.
Ripiego: v353

## v403
- Scambio: sulle tessere il gettone dei Pokédollari mostra il simbolo di rarità (cerchio, rombo, stella, stella+scintilla, fulmine) al posto della P. Converti invariato (numero di monete).
- Ripiego: v402

## v404
- Album: la carta che entra in tasca usa animazione a transform (come il Pokédex), niente più calcoli di layout a ogni frame.
- Riepilogo→icona album: le copie delle carte partivano 14px più in basso (il body ha un transform e sposta i fixed): ora si allineano all'originale.
- Luce d'ingresso in album/Pokédex: bianco caldo, meno giallo, più luminosa.
- Audio: al rientro nell'app il contesto audio viene riattivato (visibilitychange/pageshow/focus) e ricreato se resta sospeso.
- Sbusto: la carta scorsa non ricompare più per un frame (fill forwards).
- Ripiego: v403

## v405
- Album bustine: i tre puntini sono sostituiti da «Ordine» (icona frecce su/giù, dopo la tavolozza): Numero set / Pokédex, scelta ricordata per ogni set.
- Filtri album bustine: tolto «In arrivo».
- Tolti ovunque «Cambia retro delle carte» e «Esporta carte per il widget».
- Ripiego: v404

## v406
- Cloud: la scelta «telefono o cloud» ora spiega perché compare, mostra le carte di ciascun lato e la data del cloud, e indica quella consigliata (più carte).
- Ripiego: v405

## v407 · Collezione c1 — divisione in due app
- Nuova app **Collezione** (`collezione.html`, manifest e icona propri): solo album collezione, Pokédex e bacheche con carte della collezione. Niente bustine, missioni, scambi né scelta tra modalità. Statistiche: solo «Carte uniche» e «Set completati».
- Collezione usa chiavi proprie (prefisso `col_`) e al primo avvio copia i dati già segnati da CardDex (carte, album personalizzati, ordini, nome, tema); non copia i dati del gioco né la sessione cloud (si rientra col codice di accesso). Cloud: riga separata (`env` = `col`).
- CardDex: tolta la Collezione personale (modalità, selettore Album, scelta nelle bacheche e nel Pokédex). I dati della collezione restano intatti nel telefono e nel cloud, solo non più visibili; le bacheche della collezione restano salvate ma nascoste.
- Generati da `tools/split_apps.py` a partire dalla v406; test `tests/col.js`.
- Ripiego: v406 (`/tmp/base_v406.html` = tag git v406)

## Collezione c2
- Dopo l'accesso col codice, se la riga cloud della Collezione è vuota carica da sola la collezione, il nome e le bacheche della collezione dalla riga di CardDex (utile quando Safari e l'app sulla Home non condividono i dati del telefono).

## Collezione c3
- Account › Dati: «Carica da CardDex (cloud)» mostra quante carte segnate ci sono nel cloud di CardDex e le carica su richiesta; se non ce ne sono, indica di usare il backup.
- Importando un backup le bacheche del gioco non entrano più.

## Archivio immagini (sw.js, tools)
- `sw.js`: se esiste `img/index.json`, immagini e versi esterni vengono serviti dalla copia locale `img/` (con cache); se manca o fallisce, ripiego identico a prima. Senza `img/` non cambia nulla.
- `tools/make_manifest.js` genera `tools/assets_manifest.json` (4190 voci); `tools/archivia_immagini.py` scarica tutto (riprende, gentile coi siti).
- Verificato: con immagini bloccate restano i segnaposto (nome, numero, tipo); con copia locale le carte si vedono anche senza rete esterna.

## v408 · Collezione c4 — cloud semplificato
- Se telefono e cloud hanno dati diversi, niente più domande: l'app li unisce da sola (parte dal lato con più carte e aggiunge le carte segnate dell'altro; non toglie mai carte) e salva. Prima dell'unione tiene una copia dei dati del telefono, recuperabile da Account › Cronologia e salvataggio.
- Account: tolti «Sincronizza ora» e l'orario; stato «Tutto salvato nel cloud». «Versioni salvate» diventa «Cronologia e salvataggio» (con «Salva ora» per le emergenze). Testi più semplici da non collegato.
- Test: `tests/cloud.js` (unione, storico, bottone assente).
- Ripiego: v407 / c3
