(function () {
  "use strict";

  const translations = {
  "en": {
    "nav_games": "Games",
    "games_intro": "Historical strategy games from Singer Shamrock Enterprises.",
    "hanukkah_status": "Free full version · Windows",
    "hanukkah_description": "A turn-based strategy game on a hex grid. Follow the Maccabees’ campaign to retake Jerusalem and rededicate the Temple.",
    "hanukkah_released": "Available since December 11, 2026",
    "hanukkah_download": "Get the free game at miss-s.games",
    "hanukkah_playlist": "Watch the Let’s Play on YouTube",
    "games_future_title": "Future releases",
    "games_future_text": "More games from MISS S GAMES will be featured here.",
    "monomikon_website": "Visit the Arithmonomikon website",
    "monomikon_description": "The companion project explores the lore and number theory behind Arithmomagikon. Its website is online. A book edition is planned but has not yet been produced.",
    "monomikon_status": "Book edition planned · Not yet published",
    "book_website": "Visit the Arithmomagikon website",
    "book_discover": "Discover Arithmomagikon",
    "book_buy": "Buy the German paperback on Amazon.de",
    "book_price_note": "The symbolic price echoes the lunar cycle of about 29.53 days. Check Amazon for the current price and shipping.",
    "book_price": "€29.53 on Amazon.de",
    "book_editions": "German paperback available. English and French editions are not currently planned.",
    "book_paths": "Take one of three reading paths: jump straight into the mysteries, tackle the puzzles first, or follow the story of the Galatian priest.",
    "book_description": "Reveal a number someone is thinking of, predict where a chosen card will land, and work out the weekday of a birthday. Across eleven chapters, number magic, card tricks, calendar calculations and geometric puzzles reveal the mathematics behind the impossible.",
    "book_subtitle": "69 mathematical mysteries",
    "book_status": "Now available · German paperback",
    "title_home": "Singer Shamrock Enterprises — Ideas that empower",
    "title_legal": "Legal notice — Singer Shamrock Enterprises",
    "title_privacy": "Privacy — Singer Shamrock Enterprises",
    "title_notfound": "Page not found — Singer Shamrock Enterprises",
    "skip": "Skip to content",
    "nav_label": "Primary navigation",
    "language_label": "Choose language",
    "calendar_link": "Discover your Shamrock date",
    "calendar_link_aria": "Open the Shamrock Calendar",
    "calendar_phase_new": "New-moon phase",
    "calendar_phase_waxing": "Waxing moon",
    "calendar_phase_full": "Full-moon phase",
    "calendar_phase_waning": "Waning moon",
    "calendar_festival": "{name} festival day {day}",
    "legal_nav_label": "Legal information",
    "nav_purpose": "Purpose",
    "nav_realizations": "Realizations",
    "nav_status": "Status",
    "hero_eyebrow": "IDEAS · EMPOWERMENT · HARMONY",
    "hero_title": "We give thinking new possibilities.",
    "hero_lead": "Singer Shamrock develops original ideas that help people think more clearly, act more consciously and improve their lives independently — for the good of people, flora and fauna.",
    "hero_principle": "We do not take thinking away. We create ideas that enable it.",
    "status_aria": "Current brand status",
    "status_label": "Brand of Pierre Christian Ulrich Singer EI",
    "status_date": "SIREN 131 236 408",
    "purpose_kicker": "OUR PRINCIPLE",
    "purpose_title": "The idea chooses its form.",
    "purpose_text": "A method, a digital tool, a book or a new kind of experience: Singer Shamrock begins with the idea and develops the form that serves it best.",
    "projects_kicker": "FREE TOOLS",
    "projects_title": "Start practising.",
    "projects_intro": "BRATS11 and BDAYMETHOD are ready to use. Both tools are completely free.",
    "project_label": "FREE · READY TO USE",
    "bday_text": "Work out the weekday of a date using memorable anchors and a clear sequence of calculations.",
    "brats_text": "Practise mental arithmetic with structured B11 sequences and the ×11 Killer Move.",
    "sinnbild_text": "A visual reflection method with 49 images and ten positions — not fortune-telling, but a change of perspective.",
    "visit_bday": "Open BDAYMETHOD",
    "visit_brats": "Open BRATS11",
    "visit_sinnbild": "Visit sinnbild49.com",
    "texthim_text": "A guided decision tool that helps women separate facts from anxiety and choose a respectful next step.",
    "visit_texthim": "Visit texthimornot.com",
    "status_kicker": "CURRENT STATUS",
    "status_title": "A registered business. Original ideas.",
    "status_text": "Singer Shamrock Enterprises is a brand of Pierre Christian Ulrich Singer, Entrepreneur individuel (EI). It is not a separate company or legal entity.",
    "responsible_today": "Operator",
    "legal_link": "Legal notice",
    "privacy_link": "Privacy",
    "back_home": "Back to home",
    "legal_kicker": "TRANSPARENCY",
    "legal_title": "Legal notice",
    "legal_intro": "Legal information for Singer Shamrock Enterprises and its operator.",
    "publisher_title": "Publisher, operator and person responsible",
    "brand_identity_text": "Singer Shamrock Enterprises — a brand of Pierre Christian Ulrich Singer, Entrepreneur individuel (EI).",
    "project_status_title": "Brand status",
    "project_status_text": "Singer Shamrock Enterprises is a brand. It is not a separate company or legal entity.",
    "content_responsibility_title": "Responsibility for content",
    "content_responsibility_text": "Pierre Christian Ulrich Singer, Entrepreneur individuel (EI), is responsible for this website and its contents.",
    "hosting_provider_title": "Hosting provider",
    "hosting_provider_text": "SingerShamrock.com: Cloudflare Pages, Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, United States.",
    "external_links_title": "External links",
    "external_links_text": "This website links to independent websites. Their respective operators are responsible for their content and data processing.",
    "copyright_title": "Copyright",
    "copyright_text": "The names, visual identity and original contents published here may not be reproduced or used without permission, except where permitted by law.",
    "privacy_kicker": "PRIVACY",
    "privacy_title": "Privacy information",
    "privacy_intro": "A concise explanation of what this website does — and does not — collect.",
    "controller_title": "Person responsible",
    "collection_title": "No tracking",
    "collection_text": "This static website has no accounts, contact forms, advertising trackers or analytics. Its own code does not set cookies.",
    "language_storage_title": "Language preference",
    "language_storage_text": "Your selected language is remembered in your browser and included in links that preserve your language choice.",
    "hosting_title": "Technical hosting data",
    "hosting_text": "Cloudflare delivers singershamrock.com. When a page is requested, technical data such as IP address, time, requested file and browser information may be processed to deliver and protect the website.",
    "hosting_policy_link": "Cloudflare privacy policy ↗",
    "email_title": "Email contact",
    "email_text": "If you contact us by email, the information you send is used to read and answer your message. The website itself does not store the message.",
    "linked_sites_title": "Linked websites",
    "linked_sites_text": "Linked websites have their own privacy information. A purchase on a separate provider’s website is governed by that provider’s privacy information.",
    "notfound_title": "This page does not exist.",
    "notfound_text": "The idea may have moved. The home page is still here.",
    "booklets_link": "Booklets",
    "booklets_kicker": "BRATS11 + BDAYMETHOD",
    "booklets_heading": "More confidence with numbers — for work, education and everyday life.",
    "booklets_teaser": "A print edition of the BRATS11 + BDAYMETHOD booklet is planned but not yet available. The free tools are ready to use.",
    "booklets_cta": "About the booklet",
    "title_booklets": "Booklets — Singer Shamrock Enterprises",
    "booklets_title": "BRATS11 + BDAYMETHOD",
    "booklets_intro": "A companion booklet for two free number tools.",
    "booklets_status": "Print edition planned",
    "booklets_body": "A print edition is planned but has not yet been released. No PDF purchase is currently offered on this site.",
    "booklets_free": "Both web tools are completely free to use, independently of the booklet.",
    "booklets_practice": "Practise now",
    "pending_kicker": "WHAT COMES NEXT",
    "pending_title": "More ideas in preparation.",
    "pending_intro": "We are updating these projects. Their revised versions will be linked here when they are ready.",
    "pending_status": "In preparation",
    "spook_text": "A Halloween look tool, from inspiration to outfit.",
    "finalgirl_text": "A maths series for teenagers.",
    "calendar_hosting_text": "Shamrock Calendar (calendar.singershamrock.com) is hosted on GitHub Pages. Its calculation script is also loaded on this website’s home page. Provider: GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, United States.",
    "calendar_policy_link": "GitHub privacy statement ↗",
    "calendar_privacy_title": "Shamrock Calendar",
    "calendar_privacy_text": "Calendar calculations run in your browser. Dates entered into the calendar are not sent to Singer Shamrock. The calendar remembers its language preference separately. GitHub receives the technical requests needed to load the calendar and the calculation script used on this home page."
  },
  "fr": {
    "nav_games": "Jeux",
    "games_intro": "Les jeux de stratégie historique de Singer Shamrock Enterprises.",
    "hanukkah_status": "Version complète gratuite · Windows",
    "hanukkah_description": "Un jeu de stratégie au tour par tour sur une grille hexagonale. Suivez la campagne des Maccabées pour reprendre Jérusalem et consacrer à nouveau le Temple.",
    "hanukkah_released": "Offert depuis le 11 décembre 2026",
    "hanukkah_download": "Télécharger le jeu sur miss-s.games",
    "hanukkah_playlist": "Voir le Let’s Play sur YouTube",
    "games_future_title": "Prochaines parutions",
    "games_future_text": "Les prochains jeux de MISS S GAMES seront présentés ici.",
    "monomikon_website": "Visiter le site d’Arithmonomikon",
    "monomikon_description": "Ce projet explore l’univers et la théorie des nombres qui sous-tendent Arithmomagikon. Son site est en ligne. Une édition imprimée est prévue, mais elle n’a pas encore été réalisée.",
    "monomikon_status": "Édition imprimée prévue · Non publiée",
    "book_website": "Visiter le site d’Arithmomagikon",
    "book_discover": "Découvrir Arithmomagikon",
    "book_buy": "Acheter le broché allemand sur Amazon.de",
    "book_price_note": "Ce prix symbolique évoque le cycle lunaire d’environ 29,53 jours. Consultez Amazon pour le prix actuel et les frais de livraison.",
    "book_price": "29,53 € sur Amazon.de",
    "book_editions": "Édition brochée disponible en allemand. Aucune édition anglaise ou française n’est prévue pour le moment.",
    "book_paths": "Trois parcours de lecture vous attendent. Plongez dans les mystères, commencez par les énigmes ou suivez l’histoire du prêtre galate.",
    "book_description": "Devinez un nombre pensé, prédisez la position d’une carte choisie et retrouvez le jour de la semaine d’une naissance. Au fil de onze chapitres, magie des nombres, tours de cartes, calculs de calendrier et énigmes géométriques dévoilent les mathématiques derrière l’impossible.",
    "book_subtitle": "69 mystères mathématiques",
    "book_status": "Disponible · Broché en allemand",
    "title_home": "Singer Shamrock Enterprises — Des idées qui donnent le pouvoir d’agir",
    "title_legal": "Mentions légales — Singer Shamrock Enterprises",
    "title_privacy": "Confidentialité — Singer Shamrock Enterprises",
    "title_notfound": "Page introuvable — Singer Shamrock Enterprises",
    "skip": "Aller au contenu",
    "nav_label": "Navigation principale",
    "language_label": "Choisir la langue",
    "calendar_link": "Découvrez votre date Shamrock",
    "calendar_link_aria": "Ouvrir le Shamrock Calendar",
    "calendar_phase_new": "Phase de nouvelle lune",
    "calendar_phase_waxing": "Lune croissante",
    "calendar_phase_full": "Phase de pleine lune",
    "calendar_phase_waning": "Lune décroissante",
    "calendar_festival": "Jour {day} de la fête de {name}",
    "legal_nav_label": "Renseignements juridiques",
    "nav_purpose": "Raison d’être",
    "nav_realizations": "Réalisations",
    "nav_status": "Statut",
    "hero_eyebrow": "IDÉES · POUVOIR D’AGIR · HARMONIE",
    "hero_title": "Nous ouvrons de nouvelles possibilités à la pensée.",
    "hero_lead": "Singer Shamrock développe des idées originales qui aident les gens à penser plus clairement, à agir plus consciemment et à améliorer leur vie de façon autonome — au bénéfice des êtres humains, de la flore et de la faune.",
    "hero_principle": "Nous ne pensons pas à la place des gens. Nous créons des idées qui leur donnent le pouvoir d’agir.",
    "status_aria": "Statut actuel de la marque",
    "status_label": "Marque de Pierre Christian Ulrich Singer EI",
    "status_date": "SIREN 131 236 408",
    "purpose_kicker": "NOTRE PRINCIPE",
    "purpose_title": "L’idée choisit sa forme.",
    "purpose_text": "Une méthode, un outil numérique, un livre ou une expérience nouvelle : Singer Shamrock part de l’idée et développe la forme qui la sert le mieux.",
    "projects_kicker": "OUTILS GRATUITS",
    "projects_title": "Commencez à vous entraîner.",
    "projects_intro": "BRATS11 et BDAYMETHOD sont prêts à utiliser. Les deux outils sont entièrement gratuits.",
    "project_label": "GRATUIT · DISPONIBLE",
    "bday_text": "Trouvez le jour de la semaine d’une date à l’aide de repères mémorisables et d’une suite de calculs structurée.",
    "brats_text": "Exercez votre calcul mental avec les suites structurées B11 et le Killer Move ×11.",
    "sinnbild_text": "Une méthode de réflexion visuelle avec 49 images et dix positions — pas de la divination, mais un changement de perspective.",
    "visit_bday": "Ouvrir BDAYMETHOD",
    "visit_brats": "Ouvrir BRATS11",
    "visit_sinnbild": "Visiter sinnbild49.com",
    "texthim_text": "Un outil de décision guidé qui aide les femmes à distinguer les faits de l’anxiété et à choisir une prochaine étape respectueuse.",
    "visit_texthim": "Visiter texthimornot.com",
    "status_kicker": "STATUT ACTUEL",
    "status_title": "Une entreprise immatriculée. Des idées originales.",
    "status_text": "Singer Shamrock Enterprises est une marque de Pierre Christian Ulrich Singer, Entrepreneur individuel (EI). Il ne s’agit pas d’une société ni d’une personne morale distincte.",
    "responsible_today": "Exploitant",
    "legal_link": "Mentions légales",
    "privacy_link": "Confidentialité",
    "back_home": "Retour à l’accueil",
    "legal_kicker": "TRANSPARENCE",
    "legal_title": "Mentions légales",
    "legal_intro": "Renseignements juridiques concernant Singer Shamrock Enterprises et son exploitant.",
    "publisher_title": "Éditeur, exploitant et responsable du contenu",
    "brand_identity_text": "Singer Shamrock Enterprises — une marque de Pierre Christian Ulrich Singer, Entrepreneur individuel (EI).",
    "project_status_title": "Statut de la marque",
    "project_status_text": "Singer Shamrock Enterprises est une marque. Il ne s’agit pas d’une société ni d’une personne morale distincte.",
    "content_responsibility_title": "Responsabilité du contenu",
    "content_responsibility_text": "Pierre Christian Ulrich Singer, Entrepreneur individuel (EI), assume la responsabilité de ce site et de son contenu.",
    "hosting_provider_title": "Hébergeur",
    "hosting_provider_text": "SingerShamrock.com : Cloudflare Pages, Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, États-Unis.",
    "external_links_title": "Liens externes",
    "external_links_text": "Ce site contient des liens vers des sites indépendants. Leurs exploitants respectifs sont responsables de leur contenu et du traitement des données.",
    "copyright_title": "Droits d’auteur",
    "copyright_text": "Les noms, l’identité visuelle et les contenus originaux publiés ici ne peuvent pas être reproduits ou utilisés sans autorisation, sauf dans les cas permis par la loi.",
    "privacy_kicker": "CONFIDENTIALITÉ",
    "privacy_title": "Renseignements sur la confidentialité",
    "privacy_intro": "Une explication concise de ce que ce site recueille — et ne recueille pas.",
    "controller_title": "Personne responsable",
    "collection_title": "Aucun suivi",
    "collection_text": "Ce site statique n’a ni compte, ni formulaire de contact, ni traceur publicitaire, ni outil d’analyse. Son propre code ne crée aucun témoin de connexion.",
    "language_storage_title": "Préférence linguistique",
    "language_storage_text": "La langue choisie est mémorisée dans votre navigateur et incluse dans les liens qui conservent votre choix de langue.",
    "hosting_title": "Données techniques d’hébergement",
    "hosting_text": "Cloudflare fournit singershamrock.com. Lorsqu’une page est demandée, des données techniques comme l’adresse IP, l’heure, le fichier demandé et des renseignements sur le navigateur peuvent être traitées pour fournir et protéger le site.",
    "hosting_policy_link": "Politique de confidentialité de Cloudflare ↗",
    "email_title": "Contact par courriel",
    "email_text": "Si vous communiquez avec nous par courriel, les renseignements envoyés servent à lire votre message et à y répondre. Le site lui-même ne conserve pas le message.",
    "linked_sites_title": "Sites liés",
    "linked_sites_text": "Les sites liés disposent de leurs propres renseignements sur la confidentialité. Un achat sur le site d’un prestataire distinct relève des renseignements sur la confidentialité de ce prestataire.",
    "notfound_title": "Cette page n’existe pas.",
    "notfound_text": "L’idée a peut-être déménagé. La page d’accueil est toujours ici.",
    "booklets_link": "Livrets",
    "booklets_kicker": "BRATS11 + BDAYMETHOD",
    "booklets_heading": "Plus d’aisance avec les nombres — au travail, dans les études et au quotidien.",
    "booklets_teaser": "Une édition imprimée du livret BRATS11 + BDAYMETHOD est prévue, mais elle n’est pas encore disponible. Les outils restent gratuits et accessibles.",
    "booklets_cta": "À propos du livret",
    "title_booklets": "Livrets — Singer Shamrock Enterprises",
    "booklets_title": "BRATS11 + BDAYMETHOD",
    "booklets_intro": "Un livret pour accompagner deux outils numériques gratuits.",
    "booklets_status": "Édition imprimée prévue",
    "booklets_body": "Une édition imprimée est prévue, mais elle n’a pas encore paru. Aucun achat du PDF n’est proposé sur ce site pour le moment.",
    "booklets_free": "Les deux outils web sont entièrement gratuits, indépendamment du livret.",
    "booklets_practice": "Exercez-vous dès maintenant",
    "pending_kicker": "LA SUITE",
    "pending_title": "D’autres idées en préparation.",
    "pending_intro": "Nous mettons ces projets à jour. Leurs nouvelles versions seront accessibles ici lorsqu’elles seront prêtes.",
    "pending_status": "En préparation",
    "spook_text": "Un outil pour votre look d’Halloween, de l’inspiration à la tenue.",
    "finalgirl_text": "Une série de mathématiques pour les ados.",
    "calendar_hosting_text": "Le Shamrock Calendar (calendar.singershamrock.com) est hébergé sur GitHub Pages. Son script de calcul est également chargé sur la page d’accueil de ce site. Hébergeur : GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, États-Unis.",
    "calendar_policy_link": "Déclaration de confidentialité de GitHub ↗",
    "calendar_privacy_title": "Shamrock Calendar",
    "calendar_privacy_text": "Les calculs du calendrier s’effectuent dans votre navigateur. Les dates saisies ne sont pas envoyées à Singer Shamrock. Le calendrier mémorise sa préférence linguistique séparément. GitHub reçoit les requêtes techniques nécessaires au chargement du calendrier et du script de calcul utilisé sur cette page d’accueil."
  },
  "de": {
    "nav_games": "Spiele",
    "games_intro": "Historische Strategiespiele von Singer Shamrock Enterprises.",
    "hanukkah_status": "Kostenlose Vollversion · Windows",
    "hanukkah_description": "Ein rundenbasiertes Strategiespiel auf Hexfeldern. Begleite die Makkabäer bei der Rückeroberung Jerusalems und der Wiedereinweihung des Tempels.",
    "hanukkah_released": "Verfügbar seit dem 11. Dezember 2026",
    "hanukkah_download": "Kostenloser Download auf miss-s.games",
    "hanukkah_playlist": "Let’s Play auf YouTube ansehen",
    "games_future_title": "Künftige Spiele",
    "games_future_text": "Hier stellen wir weitere Spiele von MISS S GAMES vor.",
    "monomikon_website": "Zur Arithmonomikon-Website",
    "monomikon_description": "Das Begleitprojekt vertieft die Vorgeschichte und die Zahlenlehre hinter dem Arithmomagikon. Die Website ist online. Eine Buchausgabe ist geplant, aber noch nicht umgesetzt.",
    "monomikon_status": "Buchausgabe geplant · Noch nicht erschienen",
    "book_website": "Zur Arithmomagikon-Website",
    "book_discover": "Arithmomagikon entdecken",
    "book_buy": "Deutsches Taschenbuch auf Amazon.de kaufen",
    "book_price_note": "Der symbolische Preis spielt auf den Mondzyklus von rund 29,53 Tagen an. Den aktuellen Preis und die Versandkosten siehst du bei Amazon.",
    "book_price": "29,53 € auf Amazon.de",
    "book_editions": "Deutsches Taschenbuch erhältlich. Eine englische oder französische Ausgabe ist derzeit nicht geplant.",
    "book_paths": "Wähle einen von drei Lesepfaden. Steig direkt in die Mysterien ein, stell dich zuerst den Rätseln oder folge der Geschichte des galatischen Priesters.",
    "book_description": "Enthülle eine gedachte Zahl, sage voraus, wo eine frei gewählte Karte auftaucht, und berechne den Wochentag eines Geburtsdatums. In elf Kapiteln zeigen Zahlenmagie, Kartentricks, Kalenderrechnungen und geometrische Rätsel, welche Mathematik hinter dem scheinbar Unmöglichen steckt.",
    "book_subtitle": "69 mathematische Mysterien",
    "book_status": "Jetzt erhältlich · Deutsches Taschenbuch",
    "title_home": "Singer Shamrock Enterprises — Ideen, die befähigen",
    "title_legal": "Impressum — Singer Shamrock Enterprises",
    "title_privacy": "Datenschutz — Singer Shamrock Enterprises",
    "title_notfound": "Seite nicht gefunden — Singer Shamrock Enterprises",
    "skip": "Zum Inhalt springen",
    "nav_label": "Hauptnavigation",
    "language_label": "Sprache wählen",
    "calendar_link": "Entdecke dein Shamrock-Datum",
    "calendar_link_aria": "Shamrock Calendar öffnen",
    "calendar_phase_new": "Neumondphase",
    "calendar_phase_waxing": "Zunehmender Mond",
    "calendar_phase_full": "Vollmondphase",
    "calendar_phase_waning": "Abnehmender Mond",
    "calendar_festival": "{name}-Festtag {day}",
    "legal_nav_label": "Rechtliche Informationen",
    "nav_purpose": "Leitidee",
    "nav_realizations": "Realisierungen",
    "nav_status": "Status",
    "hero_eyebrow": "IDEEN · BEFÄHIGUNG · EINKLANG",
    "hero_title": "Wir geben dem Denken neue Möglichkeiten.",
    "hero_lead": "Singer Shamrock entwickelt eigenständige Ideen, die Menschen helfen, klarer zu denken, bewusster zu handeln und ihr Leben selbstbestimmt zu verbessern — zum Wohl von Mensch, Flora und Fauna.",
    "hero_principle": "Wir nehmen Menschen das Denken nicht ab. Wir entwickeln Ideen, die sie befähigen.",
    "status_aria": "Aktueller Markenstatus",
    "status_label": "Marke von Pierre Christian Ulrich Singer EI",
    "status_date": "SIREN 131 236 408",
    "purpose_kicker": "UNSER PRINZIP",
    "purpose_title": "Die Idee wählt ihre Form.",
    "purpose_text": "Eine Methode, ein digitales Werkzeug, ein Buch oder eine neuartige Erfahrung: Singer Shamrock beginnt mit der Idee und entwickelt die Form, die ihr am besten dient.",
    "projects_kicker": "KOSTENLOSE TOOLS",
    "projects_title": "Starte dein Training.",
    "projects_intro": "BRATS11 und BDAYMETHOD sind einsatzbereit. Beide Tools sind vollständig kostenlos nutzbar.",
    "project_label": "KOSTENLOS · VERFÜGBAR",
    "bday_text": "Ermittle den Wochentag eines Datums mit einprägsamen Ankern und einer klaren Rechenfolge.",
    "brats_text": "Übe Kopfrechnen mit strukturierten B11-Rechenfolgen und dem Killer Move ×11.",
    "sinnbild_text": "Eine visuelle Reflexionsmethode mit 49 Bildern und zehn Positionen — keine Wahrsagerei, sondern ein Perspektivwechsel.",
    "visit_bday": "BDAYMETHOD öffnen",
    "visit_brats": "BRATS11 öffnen",
    "visit_sinnbild": "sinnbild49.com besuchen",
    "texthim_text": "Ein geführtes Entscheidungstool, das Frauen hilft, Fakten von Ängsten zu trennen und einen respektvollen nächsten Schritt zu wählen.",
    "visit_texthim": "texthimornot.com besuchen",
    "status_kicker": "AKTUELLER STATUS",
    "status_title": "Ein eingetragenes Unternehmen. Eigenständige Ideen.",
    "status_text": "Singer Shamrock Enterprises ist eine Marke von Pierre Christian Ulrich Singer, Entrepreneur individuel (EI). Sie ist weder eine eigenständige Gesellschaft noch eine eigene juristische Person.",
    "responsible_today": "Betreiber",
    "legal_link": "Impressum",
    "privacy_link": "Datenschutz",
    "back_home": "Zur Startseite",
    "legal_kicker": "TRANSPARENZ",
    "legal_title": "Impressum",
    "legal_intro": "Rechtliche Angaben zu Singer Shamrock Enterprises und seinem Betreiber.",
    "publisher_title": "Anbieter, Betreiber und inhaltlich Verantwortlicher",
    "brand_identity_text": "Singer Shamrock Enterprises — eine Marke von Pierre Christian Ulrich Singer, Entrepreneur individuel (EI).",
    "project_status_title": "Markenstatus",
    "project_status_text": "Singer Shamrock Enterprises ist eine Marke. Sie ist weder eine eigenständige Gesellschaft noch eine eigene juristische Person.",
    "content_responsibility_title": "Verantwortung für Inhalte",
    "content_responsibility_text": "Pierre Christian Ulrich Singer, Entrepreneur individuel (EI), ist für diese Website und ihre Inhalte verantwortlich.",
    "hosting_provider_title": "Hostinganbieter",
    "hosting_provider_text": "SingerShamrock.com: Cloudflare Pages, Cloudflare, Inc., 101 Townsend Street, San Francisco, CA 94107, Vereinigte Staaten.",
    "external_links_title": "Externe Links",
    "external_links_text": "Diese Website verlinkt auf unabhängige Websites. Für deren Inhalte und Datenverarbeitung sind die jeweiligen Betreiber verantwortlich.",
    "copyright_title": "Urheberrecht",
    "copyright_text": "Die hier veröffentlichten Namen, die visuelle Identität und die eigenständigen Inhalte dürfen ohne Erlaubnis nicht vervielfältigt oder verwendet werden, soweit es das Gesetz nicht ausdrücklich gestattet.",
    "privacy_kicker": "DATENSCHUTZ",
    "privacy_title": "Datenschutzhinweise",
    "privacy_intro": "Eine kurze Erklärung dazu, was diese Website erhebt — und was nicht.",
    "controller_title": "Verantwortliche Person",
    "collection_title": "Kein Tracking",
    "collection_text": "Diese statische Website besitzt keine Konten, Kontaktformulare, Werbetracker oder Analysedienste. Der eigene Seitencode setzt keine Cookies.",
    "language_storage_title": "Sprachauswahl",
    "language_storage_text": "Die gewählte Sprache wird in deinem Browser gespeichert und in Links weitergegeben, die deine Sprachwahl beibehalten.",
    "hosting_title": "Technische Hosting-Daten",
    "hosting_text": "Cloudflare liefert singershamrock.com aus. Beim Seitenaufruf können technische Daten wie IP-Adresse, Zeitpunkt, angeforderte Datei und Browserinformationen verarbeitet werden, um die Website auszuliefern und zu schützen.",
    "hosting_policy_link": "Datenschutzerklärung von Cloudflare ↗",
    "email_title": "Kontakt per E-Mail",
    "email_text": "Wenn du per E-Mail Kontakt aufnimmst, werden die übersandten Informationen verwendet, um deine Nachricht zu lesen und zu beantworten. Die Website selbst speichert die Nachricht nicht.",
    "linked_sites_title": "Verlinkte Websites",
    "linked_sites_text": "Verlinkte Websites haben eigene Datenschutzhinweise. Für einen Kauf auf der Website eines separaten Anbieters gelten dessen Datenschutzhinweise.",
    "notfound_title": "Diese Seite gibt es nicht.",
    "notfound_text": "Vielleicht ist die Idee umgezogen. Die Startseite ist weiterhin da.",
    "booklets_link": "Booklets",
    "booklets_kicker": "BRATS11 + BDAYMETHOD",
    "booklets_heading": "Mehr Sicherheit im Umgang mit Zahlen – für Beruf, Bildung und Alltag.",
    "booklets_teaser": "Eine gedruckte Ausgabe des Booklets zu BRATS11 + BDAYMETHOD ist geplant, aber noch nicht erhältlich. Die kostenlosen Tools kannst du bereits nutzen.",
    "booklets_cta": "Über das Booklet",
    "title_booklets": "Booklets — Singer Shamrock Enterprises",
    "booklets_title": "BRATS11 + BDAYMETHOD",
    "booklets_intro": "Ein Begleitheft zu zwei kostenlosen Rechentools.",
    "booklets_status": "Druckausgabe geplant",
    "booklets_body": "Eine gedruckte Ausgabe ist geplant, aber noch nicht erschienen. Ein PDF-Kauf wird auf dieser Website derzeit nicht angeboten.",
    "booklets_free": "Beide Webtools sind unabhängig vom Booklet vollständig kostenlos nutzbar.",
    "booklets_practice": "Jetzt üben",
    "pending_kicker": "WAS ALS NÄCHSTES KOMMT",
    "pending_title": "Weitere Ideen in Vorbereitung.",
    "pending_intro": "Wir überarbeiten diese Projekte. Ihre aktualisierten Versionen werden hier verlinkt, sobald sie bereit sind.",
    "pending_status": "In Vorbereitung",
    "spook_text": "Ein Tool für deinen Halloween-Look – von der Inspiration bis zum Outfit.",
    "finalgirl_text": "Eine Mathematikreihe für Teenies.",
    "calendar_hosting_text": "Shamrock Calendar (calendar.singershamrock.com) wird auf GitHub Pages gehostet. Sein Berechnungsskript wird auch auf der Startseite dieser Website geladen. Anbieter: GitHub, Inc., 88 Colin P. Kelly Jr. St., San Francisco, CA 94107, Vereinigte Staaten.",
    "calendar_policy_link": "Datenschutzerklärung von GitHub ↗",
    "calendar_privacy_title": "Shamrock Calendar",
    "calendar_privacy_text": "Die Kalenderberechnungen erfolgen in deinem Browser. Eingegebene Kalenderdaten werden nicht an Singer Shamrock gesendet. Der Kalender speichert seine Sprachauswahl separat. GitHub erhält die technischen Anfragen zum Laden des Kalenders und des auf dieser Startseite verwendeten Berechnungsskripts."
  }
};

  const weekdayNames = {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    fr: ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"],
    de: ["Sonntag", "Montag", "Dienstag", "Mittwoch", "Donnerstag", "Freitag", "Samstag"]
  };

  const moonEmoji = { new: "🌑", waxing: "🌒", full: "🌕", waning: "🌘" };

  const validLanguages = new Set(Object.keys(translations));
  const page = document.body.dataset.page || "home";
  const languageButtons = Array.from(document.querySelectorAll("[data-language]"));

  function preferredLanguage() {
    const rawLanguage = new URLSearchParams(window.location.search).get("lang");
    const queryLanguage = rawLanguage === "fr-CA" ? "fr" : rawLanguage === "en-US" ? "en" : rawLanguage === "de-DE" ? "de" : rawLanguage;
    if (validLanguages.has(queryLanguage)) return queryLanguage;

    try {
      const storedLanguage = window.localStorage.getItem("sse-language");
      if (validLanguages.has(storedLanguage)) return storedLanguage;
    } catch (_) {
      // The page works normally when browser storage is unavailable.
    }

    return "en";
  }

  function translate(language, updateUrl) {
    const dictionary = translations[language] || translations.en;
    document.documentElement.lang = language === "fr" ? "fr-CA" : language === "en" ? "en-US" : "de-DE";
    document.body.dataset.lang = language;
    document.title = dictionary[`title_${page}`] || dictionary.title_home;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = dictionary[element.dataset.i18n];
      if (typeof value === "string") element.textContent = value;
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
      const value = dictionary[element.dataset.i18nAria];
      if (typeof value === "string") element.setAttribute("aria-label", value);
    });

    languageButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.language === language));
    });

    try {
      window.localStorage.setItem("sse-language", language);
    } catch (_) {
      // Language still changes for the current page.
    }

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("lang", language);
      window.history.replaceState({}, "", url);
    }

    document.querySelectorAll("a.preserve-lang").forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:")) return;
      const target = new URL(href, window.location.href);
      target.searchParams.set("lang", language);
      link.setAttribute("href", `${target.pathname}?${target.searchParams.toString()}${target.hash}`);
    });

    document.querySelectorAll("a[data-tool-language]").forEach((link) => {
      const target = new URL(link.href);
      target.searchParams.set("lang", language === "fr" && target.hostname !== "calendar.singershamrock.com" ? "fr-CA" : language);
      link.href = target.href;
    });
    document.querySelectorAll("a[data-book-language]").forEach((link) => {
      const target = new URL(link.href);
      target.pathname = `/${language}/`;
      link.href = target.href;
    });
    renderCurrentShamrockDate(language);
  }

  function renderCurrentShamrockDate(language) {
    const engine = window.ShamrockCalendarEngine;
    const dateElement = document.querySelector("#calendar-current-date");
    if (!engine || !dateElement) return;
    const now = new Date();
    const result = engine.convertRevisedJulianDate({
      year: now.getUTCFullYear(),
      month: now.getUTCMonth() + 1,
      day: now.getUTCDate()
    });
    if (!result.ok) return;
    const period = result.beforeSunset || result.afterSunset;
    const dictionary = translations[language] || translations.en;
    dateElement.textContent = `${weekdayNames[language][period.weekday]} · ${period.shamrock.day}. ${period.shamrock.monthName} ${period.shamrock.year}`;
    document.querySelector("#calendar-current-moon").textContent = moonEmoji[period.moonPhase];
    document.querySelector("#calendar-current-phase").textContent = `${moonEmoji[period.moonPhase]} ${dictionary[`calendar_phase_${period.moonPhase}`]}`;
    const festivalElement = document.querySelector("#calendar-current-festival");
    if (period.festival) {
      const text = dictionary.calendar_festival
        .replace("{name}", period.festival.name)
        .replace("{day}", String(period.festival.dayNumber));
      festivalElement.textContent = `🍀 ${period.festival.emoji} ${text}`;
      festivalElement.hidden = false;
    } else {
      festivalElement.hidden = true;
    }
  }

  function scheduleUtcRefresh() {
    const now = new Date();
    const nextMidnight = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1);
    window.setTimeout(() => {
      renderCurrentShamrockDate(document.documentElement.lang.slice(0, 2));
      scheduleUtcRefresh();
    }, Math.max(1000, nextMidnight - now.getTime() + 250));
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => translate(button.dataset.language, true));
  });

  const today = new Date();
  const isVonSteubenDay = today.getMonth() === 8 && today.getDate() === 17;
  document.querySelectorAll("[data-von-steuben]").forEach((banner) => {
    banner.hidden = !isVonSteubenDay;
  });
  document.querySelectorAll("[data-holiday-year]").forEach((element) => {
    element.textContent = String(today.getFullYear());
  });
  document.querySelectorAll("[data-current-year]").forEach((element) => {
    element.textContent = String(today.getFullYear());
  });

  translate(preferredLanguage(), false);
  scheduleUtcRefresh();
})();
