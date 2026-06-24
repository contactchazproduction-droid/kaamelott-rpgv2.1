// ============================================================
//  CHAPITRE 4 — LE COMPLOT DES CENDRES
//  Une intrigue interne : Arthur est empoisonné lors d'un banquet.
//  Quelqu'un veut le trône. Le héros mène l'enquête en secret :
//  interroger les suspects, fouiller des lieux, croiser les indices,
//  puis accuser. Plusieurs coupables / fins selon les indices réunis.
//  Secrets pour try-hards : un vrai coupable caché, une fin "parfaite",
//  un easter egg lié aux choix des chapitres précédents.
// ============================================================

export const SCENES_CH4 = {
  ch4_intro: {
    id: "ch4_intro", lieu: "Camelot — La Grande Salle", chapitre: 4,
    texte: [
      "Trois mois de paix. Un banquet pour fêter la destruction du Graal.",
      "Arthur lève sa coupe, un discours pompeux à la bouche : — À Camelot ! À la paix ! À moi, accessoirement, mais surtout à la paix !",
      "Il boit. Il sourit. Puis son sourire se fige.",
      "La coupe lui échappe des mains. Arthur s'effondre sur la table, le visage gris.",
      "Panique générale. Bohort hurle. Léodagan dégaine (contre personne en particulier). Perceval applaudit, croyant à un numéro.",
      "Merlin se précipite, examine la coupe, renifle, blêmit.",
      "— Du poison. De l'aconit du Nord. Quelqu'un a essayé de tuer le roi.",
      "Arthur respire encore, mais à peine. On l'emporte dans ses appartements.",
    ],
    choix: [
      { texte: "Suivre Merlin au chevet d'Arthur", suivant: "ch4_chevet", effet: { intelligence: +2 }, rep: "— Comment va-t-il ?" },
    ]
  },

  ch4_chevet: {
    id: "ch4_chevet", lieu: "Les Appartements d'Arthur", chapitre: 4,
    texte: [
      "Arthur est livide, mais conscient. Il vous agrippe le poignet d'une main faible.",
      "— Écoutez-moi. Le poison venait de MA coupe. Quelqu'un, ici, dans ces murs, veut ma place.",
      "— Vous avez une idée de qui ?",
      "— Si j'avais une idée, je vous le dirais, andouille. C'est pour ça que je vous charge de l'enquête. Vous. En secret.",
      "Merlin intervient : — Pourquoi lui et pas la garde ?",
      "— Parce que la garde, le conseil, les seigneurs... le traître est peut-être l'un d'eux. Lui, je lui fais confiance. Il a détruit le Graal sans me trahir. C'est déjà mieux que la moyenne ici.",
      "Arthur tousse. — Trouvez-le. Avant qu'il réessaie. Et cette fois, je serai peut-être pas aussi chanceux.",
    ],
    choix: [
      { texte: "Accepter la mission", suivant: "ch4_hub", effet: { courage: +2, intelligence: +1 }, rep: "— Je vais trouver qui a fait ça." },
    ]
  },

  // ===== HUB D'ENQUÊTE : interroger les suspects et fouiller =====
  ch4_hub: {
    id: "ch4_hub", lieu: "Camelot — Cour intérieure", chapitre: 4,
    debloque: ["ch4_leodagan", "ch4_blaise", "ch4_seigneur", "ch4_conseiller", "ch4_cuisine"],
    texte: [
      "Vous voilà enquêteur royal officieux. Quatre personnes étaient assez proches d'Arthur pour empoisonner sa coupe.",
      "Et il y a la cuisine, par où tous les plats — et les coupes — sont passés.",
      "Merlin vous glisse : — Interroge qui tu veux, fouille où tu peux. Mais sois malin : si le traître se sait soupçonné, il frappera plus vite. Croise les indices avant d'accuser qui que ce soit.",
      "À vous de jouer. (Réunissez des indices, puis rendez votre verdict quand vous vous sentez prêt.)",
    ],
    choix: [
      { texte: "🗡️ Interroger Léodagan (le beau-père belliqueux)", suivant: "ch4_leodagan", effet: {}, rep: "— Léodagan. Un mot." },
      { texte: "📖 Interroger le Père Blaise (le chroniqueur)", suivant: "ch4_blaise", effet: {}, rep: "— Mon père, j'ai des questions." },
      { texte: "🎩 Interroger Sieur Dancrède (le nouveau seigneur ambitieux)", suivant: "ch4_seigneur", effet: {}, rep: "— Sieur Dancrède, vous avez un instant ?" },
      { texte: "🐍 Interroger Mariadec (le conseiller mielleux)", suivant: "ch4_conseiller", effet: {}, rep: "— Mariadec. Parlons." },
      { texte: "🍲 Fouiller les cuisines", suivant: "ch4_cuisine", effet: {}, rep: "— Voyons d'où venait cette coupe." },
      { texte: "⚖️ Rendre mon verdict (accuser quelqu'un)", suivant: "ch4_verdict", effet: { courage: +1 }, rep: "— Je crois savoir qui a fait ça." },
    ]
  },

  // ===== SUSPECT 1 : LÉODAGAN =====
  ch4_leodagan: {
    id: "ch4_leodagan", lieu: "La Salle d'Armes", chapitre: 4,
    texte: [
      "Léodagan astique une épée qui n'en avait pas besoin.",
      "— Empoisonner Arthur ? Moi ? Si j'avais voulu le tuer, j'aurais utilisé une épée. Comme un homme. Pas une fiole de bonne femme.",
      "— C'est un démenti, ça ?",
      "— C'est du BON SENS. Le poison, c'est lâche. Moi je rêve de le trucider en face depuis vingt ans, c'est pas un secret. Mais en duel loyal. Pas en douce.",
      "Il marque une pause, plus grave.",
      "— Cela dit... l'aconit du Nord, c'est une plante de tueur à gages. Quelqu'un a payé un pro. Cherche qui a de l'or et une bonne raison.",
    ],
    choix: [
      { texte: "« Qui a de l'or ET une raison, selon vous ? »", suivant: "ch4_leodagan_2", effet: { intelligence: +2 }, rep: "", indice: "indice_or" },
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: {}, rep: "— Merci, Léodagan." },
    ]
  },
  ch4_leodagan_2: {
    id: "ch4_leodagan_2", lieu: "La Salle d'Armes", chapitre: 4,
    texte: [
      "— Le nouveau, là. Dancrède. Arrivé y'a six mois, tout sourire, plein d'or, à se pavaner. Il lorgne le trône, ça se voit comme le nez au milieu de la figure.",
      "— Vous l'accusez ?",
      "— J'accuse personne, je dis ce que je vois. Le mielleux, Mariadec, est pas net non plus. Trop poli pour être honnête.",
      "Léodagan crache par terre.",
      "— Mais méfie-toi des évidences. Le coupable parfait l'est jamais autant qu'il en a l'air. *(indice : l'aconit a été payé cher → cherche l'origine de l'or)*",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +1 }, rep: "— Ça me donne des pistes." },
    ]
  },

  // ===== SUSPECT 2 : LE PÈRE BLAISE =====
  ch4_blaise: {
    id: "ch4_blaise", lieu: "Le Scriptorium", chapitre: 4,
    texte: [
      "Le Père Blaise est entouré de parchemins, une plume à la main.",
      "— Ah, le héros ! Vous tombez bien, j'écris justement le chapitre de l'empoisonnement. Très dramatique. J'ai mis que vous étiez « pâle de rage ». C'était bien, non ?",
      "— Père Blaise, vous notez TOUT ce qui se passe à Camelot ?",
      "— Absolument tout. C'est mon devoir de chroniqueur. Les banquets, les disputes, les... allées et venues nocturnes.",
      "Il rougit légèrement sur ce dernier point.",
      "— Justement. La nuit avant le banquet, j'ai vu quelqu'un sortir des cuisines à une heure indue. Je l'ai noté. Mais je dirai pas qui. Le secret du chroniqueur.",
    ],
    choix: [
      { texte: "Le convaincre de parler (charisme)", suivant: "ch4_blaise_parle", effet: { charisme: +2 }, rep: "— Une vie est en jeu, mon père.", indice: "indice_temoin" },
      { texte: "Fouiller ses notes en douce (intelligence)", suivant: "ch4_blaise_notes", effet: { intelligence: +2 }, rep: "", indice: "indice_temoin" },
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: {}, rep: "— Je reviendrai." },
    ]
  },
  ch4_blaise_parle: {
    id: "ch4_blaise_parle", lieu: "Le Scriptorium", chapitre: 4,
    texte: [
      "Le Père Blaise soupire, pose sa plume.",
      "— Bon. Puisque c'est pour sauver le roi. La silhouette que j'ai vue sortir des cuisines... elle boitait. Légèrement. Du pied gauche.",
      "— Vous êtes sûr ?",
      "— Je note tout, je vous dis. Une silhouette qui boite, capuche relevée, qui filait vers l'aile des seigneurs. Voilà. C'est tout ce que je sais.",
      "Vous notez : le coupable boite du pied gauche. *(indice clé)*",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +1 }, rep: "— Ça, c'est précieux." },
    ]
  },
  ch4_blaise_notes: {
    id: "ch4_blaise_notes", lieu: "Le Scriptorium", chapitre: 4,
    texte: [
      "Pendant qu'il radote, vous parcourez ses notes du coin de l'œil. Son écriture est minuscule mais lisible.",
      "« Nuit du banquet — silhouette sortie des cuisines, démarche claudicante (boite du pied gauche), capuche, direction aile des seigneurs. »",
      "Vous notez mentalement : le coupable boite du pied gauche.",
      "Le Père Blaise lève les yeux : — Vous lisez par-dessus mon épaule ? ... Bon. De toute façon je vous l'aurais dit. Mais avec plus de suspense.",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +2 }, rep: "— Merci, mon père." },
    ]
  },

  // ===== SUSPECT 3 : SIEUR DANCRÈDE (le coupable "évident") =====
  ch4_seigneur: {
    id: "ch4_seigneur", lieu: "L'Aile des Seigneurs", chapitre: 4,
    texte: [
      "Sieur Dancrède vous reçoit dans ses appartements luxueux. Tapis du Nord, or partout, sourire de marchand.",
      "— Le fameux héros ! Asseyez-vous. Vin ? Ah non, pardon, vu les circonstances, le vin c'est délicat. *(petit rire)*",
      "— Vous semblez bien à l'aise pour quelqu'un dont le roi vient d'être empoisonné.",
      "— Je suis ambitieux, pas idiot. Tout le monde sait que je convoite un titre plus élevé. Mais empoisonner Arthur ? Je gagnerais quoi ? Le chaos. Or le chaos, c'est mauvais pour les affaires.",
      "Il se ressert un verre, parfaitement détendu — et se lève sans la moindre raideur, démarche assurée.",
      "— Cherchez quelqu'un qui gagne quelque chose à la MORT d'Arthur, pas à son trône. C'est pas pareil.",
    ],
    choix: [
      { texte: "Observer sa démarche (a-t-il une boiterie ?)", suivant: "ch4_seigneur_demarche", effet: { intelligence: +2 }, rep: "", indice: "indice_dancrede" },
      { texte: "Le pousser dans ses retranchements", suivant: "ch4_seigneur_2", effet: { courage: +1 }, rep: "— Vous mentez très bien. Trop bien." },
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: {}, rep: "— On se reverra." },
    ]
  },
  ch4_seigneur_demarche: {
    id: "ch4_seigneur_demarche", lieu: "L'Aile des Seigneurs", chapitre: 4,
    texte: [
      "Vous l'observez marcher de long en large pendant qu'il pérore. Démarche souple, assurée. Aucune boiterie.",
      "Si le témoin du Père Blaise dit vrai (une silhouette qui boite), alors Dancrède n'est PAS celui qui est sorti des cuisines cette nuit-là.",
      "Trop évident, le seigneur ambitieux. Léodagan vous avait prévenu : méfiez-vous des évidences.",
      "Dancrède surprend votre regard. — Un problème avec mes chaussures ? Elles viennent du Nord. Comme beaucoup de choses, ici, ces temps-ci.",
      "Cette dernière phrase vous trotte dans la tête. *« Comme beaucoup de choses »...*",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +2 }, rep: "— Intéressant." },
    ]
  },
  ch4_seigneur_2: {
    id: "ch4_seigneur_2", lieu: "L'Aile des Seigneurs", chapitre: 4,
    texte: [
      "— Trop bien, dites-vous ? Je suis diplomate, c'est mon métier. Mentir, négocier, sourire... mais tuer ? Non.",
      "Il perd un peu de son flegme.",
      "— Écoutez. Je vais être franc, pour une fois. Oui, j'ai acheté des soutiens à la cour. Oui, j'ai distribué de l'or. Mais pour grimper LÉGALEMENT. Pas pour tuer.",
      "— De l'or distribué à qui ?",
      "— À des gens utiles. Des gardes. Des serviteurs. Et... un conseiller, pour qu'il appuie ma cause auprès d'Arthur. Mariadec. Demandez-lui où est passé MON or.",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +1 }, rep: "— L'or de Dancrède... chez Mariadec.", indice: "indice_or_mariadec" },
    ]
  },

  // ===== SUSPECT 4 : MARIADEC (le vrai coupable, caché) =====
  ch4_conseiller: {
    id: "ch4_conseiller", lieu: "Le Cabinet du Conseil", chapitre: 4,
    texte: [
      "Mariadec, conseiller du roi, vous accueille avec un sourire onctueux. Il est assis, une couverture sur les jambes malgré la douceur.",
      "— Quel malheur, cet attentat. Notre cher roi... j'en tremble encore. Comment puis-je aider l'enquête ?",
      "— Vous étiez proche d'Arthur au banquet ?",
      "— Hélas oui, juste à côté. J'ai tout vu. Une horreur. Si seulement j'avais pu intercepter cette coupe... mais je ne me lève plus très vite, vous savez. Mes vieilles jambes.",
      "Il tapote la couverture sur ses genoux, l'air désolé. Tout en lui respire la victime impuissante et dévouée.",
      "Trop, peut-être. Quelque chose cloche, mais quoi ?",
    ],
    choix: [
      { texte: "« Vos jambes ? Vous boitez ? » (recouper avec le témoin)", suivant: "ch4_conseiller_boite", effet: { intelligence: +3 }, rep: "", indice: "indice_mariadec_boite", requiertIndice: "indice_temoin" },
      { texte: "L'interroger sur l'or de Dancrède", suivant: "ch4_conseiller_or", effet: { intelligence: +2 }, rep: "— Parlons de l'or que Dancrède vous a versé.", requiertIndice: "indice_or_mariadec" },
      { texte: "Le complimenter pour le mettre en confiance", suivant: "ch4_conseiller_charme", effet: { charisme: +2 }, rep: "— Le royaume a de la chance de vous avoir." },
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: {}, rep: "— Reposez-vous, conseiller." },
    ]
  },
  ch4_conseiller_boite: {
    id: "ch4_conseiller_boite", lieu: "Le Cabinet du Conseil", chapitre: 4,
    texte: [
      "— Boiter ? Oh, un peu, avec l'âge. Le pied gauche, surtout, par temps humide.",
      "Le pied GAUCHE. Comme la silhouette vue sortant des cuisines la nuit du banquet.",
      "Vous gardez un visage neutre, mais votre cœur s'accélère. Le témoin, l'aconit du Nord, la place à côté d'Arthur... et maintenant la boiterie.",
      "— Quelque chose ne va pas ? demande Mariadec, son sourire vacillant une fraction de seconde.",
      "— Non, non. Juste une... vieille blessure à moi aussi. Je compatis.",
      "Vous tenez votre piste. Mais il vous faut un dernier élément pour être certain : le mobile. Pourquoi LUI ?",
    ],
    choix: [
      { texte: "Creuser le mobile (l'or de Dancrède)", suivant: "ch4_conseiller_or", effet: { intelligence: +2 }, rep: "— Une dernière question, conseiller." },
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +2 }, rep: "— Je vous laisse vous reposer.", indice: "indice_mariadec_boite" },
    ]
  },
  ch4_conseiller_or: {
    id: "ch4_conseiller_or", lieu: "Le Cabinet du Conseil", chapitre: 4,
    texte: [
      "À la mention de l'or de Dancrède, Mariadec se crispe imperceptiblement.",
      "— L'or de Sieur Dancrède ? Ah, oui, une... contribution pour le bien du royaume. Rien d'illégal.",
      "— Étrange. Dancrède dit vous l'avoir donné pour appuyer sa cause. Mais Arthur n'a jamais entendu parler de cette « cause ». Où est passé cet or, Mariadec ?",
      "Un silence. Le sourire onctueux se fige.",
      "— Vous posez beaucoup de questions, pour un simple héros. Faites attention. Les héros aussi, ça s'empoisonne.",
      "La menace est claire. Vous tenez votre mobile : l'or détourné, et la peur d'être découvert. *(indice : mobile de Mariadec)*",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { courage: +2 }, rep: "— On se reverra au verdict.", indice: "indice_mobile" },
    ]
  },
  ch4_conseiller_charme: {
    id: "ch4_conseiller_charme", lieu: "Le Cabinet du Conseil", chapitre: 4,
    texte: [
      "Vos compliments l'enveloppent comme du miel. Mariadec se détend, bavard.",
      "— Vous savez, j'ai consacré ma VIE à ce royaume. Trente ans de bons et loyaux services. Et que m'a-t-on offert en retour ? Un cabinet humide et des remerciements polis.",
      "Une pointe d'amertume perce sous le miel. Intéressant.",
      "— Arthur me trouve « décoratif ». Moi qui ai tenu ce royaume debout pendant qu'il courait après une coupe ! Enfin. Je radote. Que vouliez-vous savoir, déjà ?",
      "Vous notez : Mariadec nourrit une vieille rancune envers Arthur. *(indice : rancune)*",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { charisme: +1, intelligence: +1 }, rep: "— Reposez-vous bien.", indice: "indice_rancune" },
    ]
  },

  // ===== LIEU : LES CUISINES =====
  ch4_cuisine: {
    id: "ch4_cuisine", lieu: "Les Cuisines de Camelot", chapitre: 4,
    texte: [
      "Les cuisines tournent au ralenti depuis l'attentat. Le chef, un colosse nerveux, vous voit fouiner.",
      "— C'est pas moi ! J'cuisine, j'empoisonne pas ! Mes plats tuent personne ! ... enfin, sauf le ragoût de jeudi, mais c'était pas exprès.",
      "Vous examinez l'étagère des coupes royales. L'une d'elles manque. À sa place, une trace de poudre blanchâtre.",
      "Vous reniflez : âcre, végétal. De l'aconit. Et au sol, à peine visible, des empreintes de pas inégales — comme si la personne traînait légèrement une jambe.",
    ],
    choix: [
      { texte: "Analyser les empreintes inégales", suivant: "ch4_cuisine_empreintes", effet: { intelligence: +2 }, rep: "", indice: "indice_temoin" },
      { texte: "Interroger le chef sur les allées et venues", suivant: "ch4_cuisine_chef", effet: { charisme: +1 }, rep: "— Qui entre ici, la nuit ?" },
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: {}, rep: "— J'en ai assez vu ici." },
    ]
  },
  ch4_cuisine_empreintes: {
    id: "ch4_cuisine_empreintes", lieu: "Les Cuisines de Camelot", chapitre: 4,
    texte: [
      "Les empreintes sont nettes : un pas normal, puis un pas traîné. La personne qui est venue prendre la coupe BOITE. Du pied gauche.",
      "Ce n'est ni Léodagan (vif comme un jeune homme malgré son âge), ni Dancrède (démarche souple). Quelqu'un de plus âgé. Ou qui feint la faiblesse.",
      "Vous relevez un peu de poudre d'aconit dans un linge. Une preuve matérielle.",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +2 }, rep: "— Une silhouette qui boite...", indice: "indice_preuve" },
    ]
  },
  ch4_cuisine_chef: {
    id: "ch4_cuisine_chef", lieu: "Les Cuisines de Camelot", chapitre: 4,
    texte: [
      "— La nuit ? Personne devrait entrer. Mais bon, le vieux conseiller, là, Mariadec, il vient parfois se chercher une tisane. Il dort mal, qu'il dit.",
      "— Mariadec vient la nuit dans les cuisines ?",
      "— Ouais, de temps en temps. Un vieux monsieur tout gentil. Il boite, le pauvre. Toujours à dire qu'on le respecte pas assez.",
      "Le chef hausse les épaules, retournant à ses fourneaux, sans réaliser ce qu'il vient de lâcher.",
    ],
    choix: [
      { texte: "Retourner enquêter", suivant: "ch4_hub", effet: { intelligence: +2 }, rep: "— Très instructif, merci.", indice: "indice_temoin" },
    ]
  },

  // ===== LE VERDICT : accuser un suspect =====
  ch4_verdict: {
    id: "ch4_verdict", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 4,
    texte: [
      "Vous réunissez la cour. Arthur, pâle mais debout, s'appuie sur son trône. Tous les suspects sont là.",
      "Léodagan, méfiant. Le Père Blaise, sa plume prête. Dancrède, élégant et nerveux. Mariadec, doucereux, emmitouflé dans sa couverture.",
      "— Alors ? lance Arthur. Qui a essayé de me transformer en feu roi ?",
      "Le silence se fait. Tous les regards sur vous. À Camelot comme ailleurs, accuser sans preuve, c'est jouer sa propre tête.",
      "C'est l'heure de désigner le coupable. Choisissez bien : une mauvaise accusation, et le vrai traître restera libre... pour réessayer.",
    ],
    choix: [
      { texte: "🗡️ Accuser Léodagan", suivant: "ch4_fin_erreur_leo", effet: {}, rep: "— C'est Léodagan. Il hait Arthur depuis toujours." },
      { texte: "🎩 Accuser Sieur Dancrède (l'ambitieux)", suivant: "ch4_fin_erreur_dancrede", effet: {}, rep: "— Dancrède. L'ambition rend fou." },
      { texte: "🐍 Accuser Mariadec, AVEC les preuves", suivant: "ch4_fin_juste", effet: { intelligence: +3 }, rep: "— Le coupable est parmi nous depuis le début.", requiertIndices: ["indice_temoin", "indice_mobile"] },
      { texte: "🐍 Accuser Mariadec (sur une intuition)", suivant: "ch4_fin_intuition", effet: { courage: +1 }, rep: "— C'est Mariadec. Je le sens." },
      { texte: "🕯️ Dévoiler TOUTE la machination (fin secrète)", suivant: "ch4_fin_parfaite", effet: { intelligence: +5 }, rep: "— Asseyez-vous. Cette histoire est plus profonde que vous ne croyez.", requiertIndices: ["indice_temoin", "indice_mobile", "indice_preuve", "indice_dancrede"] },
    ]
  },

  // ----- FIN PARFAITE (secrète, try-hard : tous les indices clés) -----
  ch4_fin_parfaite: {
    id: "ch4_fin_parfaite", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 4,
    texte: [
      "— Mariadec a versé le poison. Ça, c'est certain : il boite du pied gauche, comme la silhouette des cuisines. Il était assis à côté d'Arthur. Et il a la poudre d'aconit.",
      "Mariadec blêmit. — Mensonges ! Je—",
      "— Mais Mariadec n'a pas agi seul. L'aconit du Nord coûte une fortune. Qui l'a financé ? L'or venait de Sieur Dancrède.",
      "Dancrède bondit : — J'ai donné cet or pour ma CAUSE, pas pour un meurtre !",
      "— Exact. Vous êtes coupable de naïveté, pas de complot. Mariadec vous a manipulé : il a détourné votre or pour acheter le poison, en sachant que les soupçons tomberaient sur l'ambitieux étranger. Le coupable parfait, c'est jamais le plus évident.",
      "Un silence de mort. Puis Arthur, lentement, applaudit.",
      "— Eh bah. Trente ans que je le paie, ce Mariadec. Et il a failli m'avoir avec MA propre cour comme paravent.",
      "Mariadec, démasqué, laisse tomber le masque doucereux. Son regard devient glacial.",
      "— Trente ans de service. Et vous m'avez traité comme un meuble. J'aurais fait un bien meilleur roi que ce bouffon couronné.",
      "Les gardes l'emmènent. Avant de disparaître, il vous fixe : — Vous êtes trop malin pour votre bien. À Camelot, les gens trop malins finissent... fatigués. Rappelez-vous-en.",
    ],
    choix: [
      { texte: "Savourer le triomphe de l'enquête", suivant: "ch4_epilogue", effet: { intelligence: +3, charisme: +2 }, rep: "", item: "🕯️ Le Limier de Camelot" },
    ]
  },

  // ----- BONNE FIN (preuves suffisantes) -----
  ch4_fin_juste: {
    id: "ch4_fin_juste", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 4,
    texte: [
      "— Mariadec. C'est vous. Vous boitez du pied gauche, comme la silhouette vue sortant des cuisines la nuit du banquet. Vous étiez à côté d'Arthur. Et vous avez détourné l'or de Dancrède pour acheter le poison.",
      "Le sourire onctueux de Mariadec se fige, puis se brise.",
      "— ... Vous êtes plus malin que vous n'en avez l'air. Dommage.",
      "Il se lève — sans la moindre faiblesse, sa boiterie soudain envolée. Toute la cour retient son souffle.",
      "— Trente ans à servir un roi qui courait après une coupe pendant que JE tenais le royaume. Je méritais ce trône. Je le mérite ENCORE.",
      "Les gardes l'encerclent. Arthur, depuis son trône, secoue la tête.",
      "— Le poison. La trahison. Et moi qui te trouvais juste ennuyeux. Emmenez-le.",
      "Vous avez démasqué le traître. Camelot peut respirer. Pour l'instant.",
    ],
    choix: [
      { texte: "Voir l'épilogue", suivant: "ch4_epilogue", effet: { intelligence: +2, courage: +2 }, rep: "", item: "⚖️ Justicier de Camelot" },
    ]
  },

  // ----- FIN INTUITION (juste coupable mais sans preuves : ça passe de justesse) -----
  ch4_fin_intuition: {
    id: "ch4_fin_intuition", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 4,
    texte: [
      "— C'est Mariadec. Je le sens. Cet homme cache quelque chose.",
      "Mariadec écarquille les yeux, faussement blessé. — Moi ?! Un vieillard dévoué, accusé sans la moindre preuve ?! Sire, c'est une infamie !",
      "Arthur fronce les sourcils. — Vous avez des preuves, ou juste un « pressentiment » ?",
      "Un silence gênant. Vous n'avez rassemblé que des bribes. La cour murmure.",
      "Puis Léodagan, étonnamment, intervient : — Moi je dis qu'on fouille ses appartements. Un pressentiment, ça mange pas de pain.",
      "On fouille. On trouve un reste d'aconit caché sous une latte. Juste assez pour confirmer.",
      "Mariadec est emmené, fulminant. Vous aviez raison — mais vous avez eu de la chance. Sans la fouille de Léodagan, le doute vous aurait coûté cher.",
    ],
    choix: [
      { texte: "Voir l'épilogue", suivant: "ch4_epilogue", effet: { courage: +2 }, rep: "", item: "🍀 Le Flair (chanceux)" },
    ]
  },

  // ----- MAUVAISE FIN 1 : accuser Léodagan -----
  ch4_fin_erreur_leo: {
    id: "ch4_fin_erreur_leo", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 4,
    texte: [
      "— C'est Léodagan ! Il hait Arthur depuis vingt ans !",
      "Léodagan vous fixe, plus las que furieux. — Gamin. Si j'avais voulu le tuer, il serait mort. À l'épée. En face. J'ai jamais touché à une fiole de ma vie.",
      "Arthur lève la main. — Léodagan est insupportable, mais il a raison. C'est pas son genre. Tu t'es trompé de cible.",
      "Et pendant que tous les regards sont sur le beau-père, une silhouette emmitouflée quitte discrètement la salle. Mariadec. Personne ne le remarque. Personne sauf vous, une seconde trop tard.",
      "Trois nuits plus tard, Arthur boit une tisane. Sa dernière. Le vrai traître a réessayé — et cette fois, il a réussi.",
      "Camelot tombe entre les mains d'un roi fantoche manipulé dans l'ombre. Vous avez échoué.",
    ],
    choix: [
      { texte: "Recommencer l'enquête", suivant: "ch4_hub", effet: {}, rep: "— Non. Je peux encore rattraper ça." },
      { texte: "Accepter cette fin sombre", suivant: "FIN", effet: { lachete: +1 }, rep: "", item: "🥀 L'Échec du Limier" },
    ],
    fin: true, finType: "mauvaise"
  },

  // ----- MAUVAISE FIN 2 : accuser Dancrède (le piège évident) -----
  ch4_fin_erreur_dancrede: {
    id: "ch4_fin_erreur_dancrede", lieu: "Camelot — La Salle de la Table Ronde", chapitre: 4,
    texte: [
      "— C'est Dancrède ! L'ambitieux ! L'étranger plein d'or venu du Nord !",
      "Dancrède pâlit. — Quoi ?! Mais je— l'or, oui, mais pas le poison ! Je—",
      "La cour gronde. C'est tellement évident : le nouveau, l'ambitieux, l'étranger. Trop évident.",
      "On l'emmène malgré ses protestations. Et dans un coin de la salle, Mariadec sourit doucement dans sa couverture. Son plan a marché à la perfection : faire porter le chapeau à l'étranger.",
      "Quelques semaines plus tard, avec Dancrède au cachot et vous félicité, Mariadec frappe à nouveau. Cette fois, plus personne ne le soupçonne.",
      "Arthur meurt dans son sommeil. Le « fidèle conseiller » prend la régence. Camelot est perdu — et vous avez été son pion.",
    ],
    choix: [
      { texte: "Recommencer l'enquête", suivant: "ch4_hub", effet: {}, rep: "— L'évidence était un piège. Recommençons." },
      { texte: "Accepter cette fin sombre", suivant: "FIN", effet: { lachete: +1 }, rep: "", item: "🥀 Le Pion de Mariadec" },
    ],
    fin: true, finType: "mauvaise"
  },

  // ===== ÉPILOGUE DU CHAPITRE 4 =====
  ch4_epilogue: {
    id: "ch4_epilogue", lieu: "Camelot — L'Épilogue", chapitre: 4,
    texte: [
      "Mariadec croupit au cachot. Arthur se remet, plus méfiant qu'avant — il fait goûter ses plats par Perceval, qui est ravi de cette promotion.",
      "— Vous m'avez sauvé la vie, vous dit Arthur. Encore. Vous commencez à en faire une habitude.",
      "— C'est mon métier, apparemment.",
      "— Officieusement, vous êtes désormais mon... comment dire... mon limier. Mon œil dans l'ombre. Quand quelque chose pue le complot à Camelot, c'est vous que j'appellerai.",
      "Il vous tend une chevalière frappée d'un œil discret.",
      "— Parce qu'on s'est débarrassés d'un traître. Mais à Camelot, il en pousse toujours un nouveau. C'est presque rassurant, dans le fond.",
      "Au loin, Léodagan astique déjà une épée en marmonnant. Le Père Blaise note la scène. Bohort pleure d'émotion.",
      "Camelot est sauf. Encore une fois. Jusqu'à la prochaine.",
    ],
    choix: [
      { texte: "🏆 Voir la fin de votre légende", suivant: "FIN", effet: { charisme: +2 }, rep: "", item: "👁️ Chevalière du Limier" },
      { texte: "Recommencer une nouvelle aventure", suivant: "RESTART", effet: {}, rep: "" },
    ],
    fin: true, finType: "complot"
  },
};
