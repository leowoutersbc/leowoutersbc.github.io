/* Données du portfolio : modifier ce fichier pour mettre à jour les compétences.
   status : "ok" (trace complète), "wip" (en cours), "todo" (à venir).
   proofs : { title, pdf } pour un PDF dans assets/pdf, ou { title, code } pour un extrait. */
window.PORTFOLIO = {
 "admin": {
  "name": "Administrer",
  "title": "Administrer les réseaux et l'Internet",
  "icon": "bi-hdd-network",
  "page": "Administrer-details.html",
  "composantes": [
   "En choisissant les solutions et technologies réseaux adaptées",
   "En respectant les principes fondamentaux de la sécurité informatique",
   "En utilisant une approche rigoureuse pour la résolution des dysfonctionnements",
   "En respectant les règles métiers",
   "En assurant une veille technologique"
  ],
  "situations": [
   "Conception et administration de l'infrastructure du réseau informatique d'une entreprise",
   "Installation et administration des services réseau informatique d'une entreprise",
   "Déploiement et administration des solutions fixes pour les clients d'un opérateur de télécommunication"
  ],
  "levels": [
   {
    "n": 1,
    "label": "Assister l'administrateur du réseau",
    "year": "BUT1",
    "acs": [
     {
      "code": "AC11.01",
      "title": "Maîtriser les lois fondamentales de l'électricité afin d'intervenir sur des équipements de réseaux et télécommunications",
      "sources": [],
      "status": "todo",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Je n'ai pas encore de compte rendu dans mon dossier de première année pour cet apprentissage critique."
       ],
       [
        "Pourquoi je l'ai fait",
        ""
       ],
       [
        "Comment je l'ai fait",
        ""
       ],
       [
        "Mes difficultés",
        ""
       ],
       [
        "Ce que j'en ai appris",
        ""
       ],
       [
        "Ce que je ferais autrement",
        "À compléter avec une trace des cours d'électronique de première année."
       ]
      ],
      "proofs": []
     },
     {
      "code": "AC11.02",
      "title": "Comprendre l'architecture et les fondements des systèmes numériques, les principes du codage de l'information, des communications et de l'Internet",
      "sources": [
       "R201 TP6",
       "R201 TP8",
       "R201 TP10"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R201, j'ai étudié les protocoles qui font fonctionner Internet : j'ai capturé et analysé un échange TCP avec Wireshark (TP6), configuré la traduction d'adresses NAT et PAT entre un réseau privé et un réseau « public » (TP8), et mis en place un réseau en IPv6 (TP10)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Pour comprendre ce qui se passe réellement dans un échange : comment une connexion TCP s'ouvre et se ferme, comment plusieurs machines privées partagent une seule adresse publique, et comment IPv6 remplace IPv4."
       ],
       [
        "Comment je l'ai fait",
        "TP6 : mini-messagerie TCP entre un client et un serveur, capture Wireshark, « Follow TCP stream » et « Flow graph », vérification de Seq + Len = Ack. TP8 : NAT statique pour publier un serveur web, puis PAT (overload), vérifiés avec <code>show ip nat translations</code>. TP10 : adresses link-local, SLAAC et DHCPv6 pour le DNS."
       ],
       [
        "Mes difficultés",
        "En TP6, la taille de fenêtre TCP dépassait 65 535 alors que le champ ne fait que 2 octets : j'ai dû chercher l'option Window Scale, négociée pendant le three-way handshake. En TP8, mon routeur n'avait pas de port s0/0/0 : il a fallu ajouter le module HWIC-2T et utiliser s0/1/0."
       ],
       [
        "Ce que j'en ai appris",
        "J'ai compris le principe du PAT : plusieurs PC sortent avec la même adresse publique mais des ports différents. En IPv6, j'ai appris à calculer une adresse EUI-64 à partir de l'adresse MAC."
       ],
       [
        "Ce que je ferais autrement",
        "Je comparerais une même capture en IPv4 et en IPv6 dans Wireshark pour mieux voir ce qui change dans les en-têtes."
       ]
      ],
      "proofs": [
       {
        "title": "R201 TP6 : TCP et UDP (Wireshark)",
        "pdf": "assets/pdf/but1/R201_TP6_TCP_UDP.pdf"
       },
       {
        "title": "R201 TP8 : NAT et PAT",
        "pdf": "assets/pdf/but1/R201_TP8_NAT.pdf"
       },
       {
        "title": "R201 TP10 : IPv6",
        "pdf": "assets/pdf/but1/R201_TP10_IPv6.pdf"
       }
      ],
      "projet": {
       "text": "Dans le projet, j'ai configuré la sortie Internet du réseau CFAN sur le routeur Cisco C927 : un NAT overload (PAT) pour toute la plage 192.168.64.0/20 derrière l'adresse 10.4.1.1, et des NAT statiques pour publier le serveur web (TCP 80) et le serveur de téléphonie (UDP 5060 et ports RTP).",
       "proofs": [
        {
         "title": "Configurations Cisco du réseau CFAN",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Configurations_Cisco.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     },
     {
      "code": "AC11.03",
      "title": "Configurer les fonctions de base du réseau local",
      "sources": [
       "R201 TP1-4",
       "R201 TP11",
       "SAÉ 1.2"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai configuré des switchs et des routeurs Cisco sous Packet Tracer : d'abord 1 routeur pour 2 réseaux, puis 2 routeurs pour 3 réseaux (R201 TP1 à 4), puis le routage inter-VLAN avec un routeur et avec un switch de niveau 3 (TP11). En SAÉ 1.2, j'ai monté la maquette d'une petite entreprise avec 4 VLAN (ADMIN, PERSONNEL, PRODUCTION, VIDEO), un DHCP sur le routeur et un serveur web."
       ],
       [
        "Pourquoi je l'ai fait",
        "Configurer les interfaces, les VLAN et le routage, c'est la base de tout réseau d'entreprise. La SAÉ 1.2 m'a mis dans une vraie situation : installer l'infrastructure d'une entreprise à partir d'une demande."
       ],
       [
        "Comment je l'ai fait",
        "Adressage des interfaces (<code>ip address</code>, <code>no shutdown</code>), vérification avec <code>show ip interface brief</code> et <code>show mac address-table</code>. Création des VLAN, ports d'accès et lien trunk vers le routeur, passerelles en 192.168.vlan.254. En TP11, j'ai remplacé le routeur par un switch de niveau 3 avec des interfaces VLAN (SVI)."
       ],
       [
        "Mes difficultés",
        "Bien comprendre le rôle du lien trunk entre le switch et le routeur : sans lui, les VLAN ne peuvent pas communiquer entre eux."
       ],
       [
        "Ce que j'en ai appris",
        "Un switch de niveau 3 peut faire le même routage inter-VLAN qu'un routeur, sans équipement supplémentaire. Noter le plan d'adressage dès le départ évite beaucoup d'erreurs."
       ],
       [
        "Ce que je ferais autrement",
        "Je ferais le schéma avec toutes les adresses avant de configurer, comme le demandait la consigne de la SAÉ, plutôt qu'à la fin."
       ]
      ],
      "proofs": [
       {
        "title": "R201 TP1 à TP4 : Switchs et routeurs, utilisations de base",
        "pdf": "assets/pdf/but1/R201_TP1-4_Switchs_Routeurs.pdf"
       },
       {
        "title": "R201 TP11 : Routage inter-VLAN",
        "pdf": "assets/pdf/but1/R201_TP11_Routage_InterVLAN.pdf"
       },
       {
        "title": "SAÉ 1.2 : Maquette réseau d'entreprise (Packet Tracer)",
        "pdf": "assets/pdf/but1/SAE12_Maquette_Reseau.pdf"
       }
      ],
      "projet": {
       "text": "J'étais responsable de la conception du réseau de notre société (CFAN) : 9 VLAN (41 à 49) en /24, un switch cœur de niveau 3 qui fait le routage inter-VLAN, trois switchs d'accès reliés par EtherChannel LACP (2 câbles par lien), Rapid-PVST avec le cœur en root bridge, VTP transparent et un VLAN natif dédié contre le VLAN hopping.",
       "proofs": [
        {
         "title": "Configurations Cisco du réseau CFAN",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Configurations_Cisco.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     },
     {
      "code": "AC11.04",
      "title": "Maîtriser les rôles et les principes fondamentaux des systèmes d'exploitation afin d'interagir avec ceux-ci pour la configuration et l'administration des réseaux et services fournis",
      "sources": [
       "R202",
       "R101 / R202",
       "R203 TP3",
       "R203 TP2"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai administré plusieurs systèmes : des machines virtuelles Linux sous VirtualBox et VMware ESXi, des conteneurs Docker (R202), un serveur Windows avec un domaine Active Directory, des utilisateurs et des groupes (TP Windows), un serveur DHCP et un serveur TFTP (R203 TP2), et des services de partage sous Linux : impression CUPS, Samba, Webmin et rsync (R203 TP3)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Un administrateur réseau travaille sur Linux comme sur Windows, et doit savoir installer et configurer les services que les utilisateurs utilisent tous les jours (partage de fichiers, impression, comptes)."
       ],
       [
        "Comment je l'ai fait",
        "R202 : création et redimensionnement de disques virtuels, dossier partagé entre hôte et invité, <code>VBoxManage</code>, proxy de l'IUT pour apt et Docker. TP Windows : rôle AD DS, promotion du domaine, création des comptes prof01 et etu01, rangés dans les groupes Profs et Élèves. R203 : configuration de <code>smb.conf</code>, partages en lecture seule ou lecture/écriture, montage d'un partage depuis Linux."
       ],
       [
        "Mes difficultés",
        "Sur le réseau de l'IUT, rien ne s'installait tant que le proxy n'était pas configuré, pour apt comme pour Docker. Sous Windows, un compte ne pouvait pas se connecter tant qu'il n'était pas activé, et la stratégie de sécurité refusait les comptes sans mot de passe."
       ],
       [
        "Ce que j'en ai appris",
        "Avec Docker, j'ai compris qu'un conteneur partage le noyau de la machine hôte (<code>uname -a</code> affiche le noyau Ubuntu dans un conteneur Debian), ce qui le rend beaucoup plus léger qu'une machine virtuelle."
       ],
       [
        "Ce que je ferais autrement",
        "Je garderais une fiche avec les réglages de proxy de l'IUT et les étapes de création de domaine, pour ne pas les rechercher à chaque TP."
       ]
      ],
      "proofs": [
       {
        "title": "R202 TP3 à TP5 : VirtualBox, VMware ESXi, Docker",
        "pdf": "assets/pdf/but1/R202_TP3-5_Virtualisation.pdf"
       },
       {
        "title": "TP Windows Server : domaine Active Directory (R101 / R202)",
        "pdf": "assets/pdf/but1/TP_Windows_Server_AD.pdf"
       },
       {
        "title": "R203 TP3 : Samba, CUPS et partage de fichiers",
        "pdf": "assets/pdf/but1/R203_TP3_Samba_CUPS.pdf"
       },
       {
        "title": "R203 TP2 : Serveurs DHCP et TFTP",
        "pdf": "assets/pdf/but1/R203_TP2_DHCP_TFTP.pdf"
       }
      ],
      "projet": {
       "text": "Sur le serveur du projet, nous avons déployé les services dans des conteneurs Docker avec un fichier docker-compose : serveur TFTP pour les téléphones, base de données, site web et mon service MQTT pour le capteur LoRa.",
       "proofs": [
        {
         "title": "Chaîne IoT LoRa : code et services Docker",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Chaine_IoT_LoRa.pdf"
        }
       ]
      }
     },
     {
      "code": "AC11.05",
      "title": "Identifier les dysfonctionnements du réseau local et savoir les signaler",
      "sources": [
       "R201 TP7",
       "R201 TP9",
       "SAÉ 1.2",
       "R203 TP2"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai analysé pourquoi des communications échouaient : avec des ACL sur des routeurs Cisco (R201 TP7), avec des règles de pare-feu Linux iptables (TP9), dans mon serveur TFTP qui ne fonctionnait pas (R203 TP2), et dans ma maquette de SAÉ 1.2 où le site web de l'entreprise n'était plus accessible."
       ],
       [
        "Pourquoi je l'ai fait",
        "Quand un ping ne passe pas, il faut savoir dire si c'est le routage, une règle de filtrage ou une mauvaise configuration, et expliquer la cause."
       ],
       [
        "Comment je l'ai fait",
        "TP7 : j'ai bloqué un PC avec une ACL standard et relevé les messages obtenus (« Destination host unreachable » dans un sens, réponse normale dans l'autre). TP9 : comparaison DROP (le client attend sans réponse) et REJECT (refus immédiat), lecture des règles avec <code>iptables -L --line-numbers</code>. SAÉ 1.2 : le serveur web était passé en DHCP ; je l'ai remis en adresse statique. R203 TP2 : vérification du service (<code>systemctl status</code>, port 69 avec <code>ss -ulnp</code>), puis tests GET et PUT depuis le client."
       ],
       [
        "Mes difficultés",
        "Avec une politique par défaut DROP, plus rien ne passait, même les pages web, car le DNS et le HTTP étaient aussi bloqués. Comprendre pourquoi une ACL bloque dans un sens et pas dans l'autre m'a demandé de bien relire où elle était appliquée (entrée ou sortie). Pour le TFTP, le problème venait de moi : j'avais créé un fichier au lieu d'un dossier pour <code>/var/lib/tftpboot</code>."
       ],
       [
        "Ce que j'en ai appris",
        "L'ordre des règles compte : elles sont lues une par une et la première qui correspond s'applique. Une ACL se termine toujours par un « deny any » implicite. Un serveur doit garder une adresse fixe."
       ],
       [
        "Ce que je ferais autrement",
        "Je testerais chaque règle juste après l'avoir ajoutée, au lieu de tout configurer puis de chercher ce qui bloque."
       ]
      ],
      "proofs": [
       {
        "title": "R201 TP7 : ACL",
        "pdf": "assets/pdf/but1/R201_TP7_ACL.pdf"
       },
       {
        "title": "R201 TP9 : Filtrage Linux (iptables, nftables)",
        "pdf": "assets/pdf/but1/R201_TP9_Filtrage_Linux.pdf"
       },
       {
        "title": "SAÉ 1.2 : Maquette réseau d'entreprise (Packet Tracer)",
        "pdf": "assets/pdf/but1/SAE12_Maquette_Reseau.pdf"
       },
       {
        "title": "R203 TP2 : Serveurs DHCP et TFTP",
        "pdf": "assets/pdf/but1/R203_TP2_DHCP_TFTP.pdf"
       }
      ],
      "projet": {
       "text": "Pendant le projet, j'ai rencontré un piège sur le switch cœur 3650 : l'EtherChannel ne se montait pas correctement tant que l'interface port-channel n'était pas créée avant les ports membres. Nous avons aussi testé une attaque VLAN hopping pour vérifier la protection du VLAN natif.",
       "proofs": [
        {
         "title": "Configurations Cisco du réseau CFAN",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Configurations_Cisco.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     },
     {
      "code": "AC11.06",
      "title": "Installer un poste client, expliquer la procédure mise en place",
      "sources": [
       "R202",
       "R101 / R202"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai installé des postes clients virtuels Linux sous VirtualBox et VMware ESXi (R202), et j'ai intégré un poste client Windows au domaine Active Directory que j'avais créé (TP Windows)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Préparer un poste prêt à l'emploi pour un utilisateur est une tâche de base en entreprise : système installé, réseau configuré et accès au domaine."
       ],
       [
        "Comment je l'ai fait",
        "Création de la VM (mémoire, disque, image ISO), installation, ajout des additions invité et du dossier partagé, configuration du proxy. Sous Windows : réglage de l'adresse IP et du DNS, puis jonction du poste au domaine, et test de connexion avec un compte du domaine."
       ],
       [
        "Mes difficultés",
        "Pour rejoindre le domaine, il fallait indiquer exactement le nom de domaine complet. Je devais aussi passer le poste client dans le domaine avant de pouvoir me connecter avec un compte étudiant."
       ],
       [
        "Ce que j'en ai appris",
        "J'ai documenté chaque étape avec des captures, ce qui me permet de refaire l'installation et de l'expliquer."
       ],
       [
        "Ce que je ferais autrement",
        "Je préparerais une VM modèle déjà configurée pour gagner du temps à chaque nouveau TP."
       ]
      ],
      "proofs": [
       {
        "title": "R202 TP3 à TP5 : VirtualBox, VMware ESXi, Docker",
        "pdf": "assets/pdf/but1/R202_TP3-5_Virtualisation.pdf"
       },
       {
        "title": "TP Windows Server : domaine Active Directory (R101 / R202)",
        "pdf": "assets/pdf/but1/TP_Windows_Server_AD.pdf"
       }
      ]
     }
    ]
   },
   {
    "n": 2,
    "label": "Administrer un réseau",
    "year": "BUT2",
    "acs": [
     {
      "code": "AC21.01",
      "title": "Configurer et dépanner le routage dynamique dans un réseau",
      "sources": [
       "R301 TP1"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai construit sous Packet Tracer un réseau de campus en architecture 3 couches (cœur, distribution, accès) : 1 routeur, 2 switchs cœur (CSW1/CSW2) et 4 switchs de distribution (DSW1 à DSW4), reliés par 11 liens point à point en /30. J'ai mis OSPF (aire 0) sur tous les équipements de niveau 3."
       ],
       [
        "Pourquoi je l'ai fait",
        "Avec 11 liens et des chemins redondants, des routes statiques auraient été ingérables et ne basculent pas en cas de panne. OSPF calcule seul les meilleurs chemins et se recalcule si un lien tombe."
       ],
       [
        "Comment je l'ai fait",
        "J'ai d'abord cartographié les liens avec <code>show cdp neighbors detail</code> et rempli un tableau d'adressage (10.0.0.0/30, 10.0.0.4/30…). Ensuite : <code>no switchport</code> + IP sur chaque port routé, puis <code>router ospf 1</code>. Vérification avec <code>show ip ospf neighbor</code> : CSW1 voit bien ses 6 voisins en état FULL, et les pings inter-VLAN et inter-bâtiment passent jusqu'au serveur web (203.0.113.2)."
       ],
       [
        "Mes difficultés",
        "Le plus long a été de ne pas me tromper de port parmi les 22 interfaces routées : j'ai dû me fixer un ordre de câblage (\"haut/bas puis croiser\"). J'ai aussi eu du mal au début avec le masque générique d'OSPF (le masque \"à l'envers\")."
       ],
       [
        "Ce que j'en ai appris",
        "Le tableau d'adressage fait <em>avant</em> la configuration m'a fait gagner beaucoup de temps au dépannage : quand un voisin manquait, je savais tout de suite quelle IP vérifier. J'ai compris que <code>show ip ospf neighbor</code> est la première commande à lancer quand une route manque."
       ],
       [
        "Ce que je ferais autrement",
        "J'ai annoncé tout le 10.0.0.0/8 en une seule ligne : ça marche mais c'est trop large. La prochaine fois, j'annoncerais chaque /30 précisément, je fixerais un <code>router-id</code> et je mettrais les interfaces côté PC en <code>passive-interface</code>."
       ]
      ],
      "proofs": [
       {
        "title": "R301 TP1 : Réseau de campus (OSPF, VLAN, HSRP)",
        "pdf": "assets/pdf/but2/R301_TP1_Reseau_Campus.pdf"
       }
      ]
     },
     {
      "code": "AC21.02",
      "title": "Configurer une politique simple de QoS et les fonctions de base de la sécurité d'un réseau",
      "sources": [
       "R301 TP2",
       "SAÉ 3.03"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R301 TP2, j'ai mis en place une première politique de QoS sous Packet Tracer : marquage du trafic (IP precedence 5), puis classification sur un routeur voisin, avec des ACL pour sélectionner le trafic. Dans la SAÉ 3.03 (en cours), je prépare la partie sécurité : SSH uniquement depuis le VLAN ADMIN et ACL de cloisonnement entre VLAN."
       ],
       [
        "Pourquoi je l'ai fait",
        "Sur un lien chargé, tous les flux ne se valent pas : la voix et la vidéo supportent mal les retards. La QoS permet de les servir en premier. Côté sécurité, un réseau d'entreprise doit empêcher qu'un poste utilisateur administre les équipements."
       ],
       [
        "Comment je l'ai fait",
        "Marquage avec une policy-map (<code>set precedence 5</code>), classification avec une class-map (<code>match precedence 5</code>). Avant ça, j'ai dû mettre OSPF en place pour que les paquets soient routés. Vérification dans le mode simulation : le champ DSCP des paquets vaut 0x28."
       ],
       [
        "Mes difficultés",
        "J'ai perdu du temps sur la syntaxe Cisco : <code>set ip precedence 5</code> et <code>match ip precedence 5</code> sont refusés, il faut écrire <code>set precedence 5</code>. J'ai aussi oublié au départ que les postes Wi-Fi devaient redemander une adresse au DHCP."
       ],
       [
        "Ce que j'en ai appris",
        "J'ai compris pourquoi on lit 0x28 : 0x28 = 40 en décimal = DSCP CS5, ce qui correspond bien à precedence 5. La QoS ne sert à rien si le routage n'est pas d'abord fonctionnel."
       ],
       [
        "Ce que je ferais autrement",
        "Je testerais la QoS avec une vraie saturation du lien pour voir la différence, au lieu de seulement vérifier le marquage. Pour la SAÉ, j'écris d'abord la matrice des flux, puis les ACL, comme le conseille le sujet."
       ]
      ],
      "proofs": [
       {
        "title": "R301 TP2 : Introduction à la QoS",
        "pdf": "assets/pdf/but2/R301_TP2_QoS.pdf"
       }
      ]
     },
     {
      "code": "AC21.03",
      "title": "Déployer des postes clients et des solutions virtualisées",
      "sources": [
       "R303",
       "SAÉ 3.03"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R303, j'ai déployé à chaque TP un serveur et un client Ubuntu derrière une RT-Box (routeur virtuel) : IP fixe, nom d'hôte (<code>ns-serveur</code>, <code>monclient1</code>) et DNS forcé. Pour la SAÉ 3.03, j'ai installé EVE-NG dans VMware pour simuler tout le réseau multi-sites (routeurs et switchs Cisco vIOS, serveurs Debian, VPCS)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Packet Tracer ne suffit plus pour la SAÉ : il faut de vrais systèmes (Debian pour le DNS, les logs, la vidéo). La virtualisation permet de monter un réseau d'entreprise complet sur un seul PC."
       ],
       [
        "Comment je l'ai fait",
        "Côté client : <code>nmcli</code> pour ignorer le DNS donné par le DHCP et imposer celui du serveur, puis <code>resolvectl status</code> pour vérifier. Côté EVE-NG : VM à 11 Go de RAM et 4 cœurs, virtualisation VT-x activée, images envoyées en SFTP (WinSCP) dans <code>/opt/unetlab/addons/qemu/</code>, puis <code>fixpermissions</code>."
       ],
       [
        "Mes difficultés",
        "Le mode réseau des VM (NAT, réseau interne, pont) m'a souvent piégé : je devais passer en NAT pour installer les paquets puis revenir en interne. Pour EVE-NG, la virtualisation imbriquée ne marchait pas tant qu'Hyper-V était actif sous Windows."
       ],
       [
        "Ce que j'en ai appris",
        "J'ai appris à vérifier les prérequis matériels avant d'installer (test <code>egrep</code> de virtualisation) et à démarrer les nœuds par phases pour ne pas saturer les 16 Go de RAM."
       ],
       [
        "Ce que je ferais autrement",
        "Je ferais un script ou un modèle de VM déjà configurée pour ne pas refaire l'IP et le nom d'hôte à chaque TP. J'ai aussi appris à sauvegarder le lab en versions datées."
       ]
      ],
      "proofs": [
       {
        "title": "R303 TP1 : Service DNS (bind9)",
        "pdf": "assets/pdf/but2/R303_TP1_DNS.pdf"
       }
      ]
     },
     {
      "code": "AC21.04",
      "title": "Déployer des services réseaux avancés et systèmes de supervision",
      "sources": [
       "R303 TP1",
       "R303 TP2",
       "R301 TP4",
       "R310 TP2"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai installé un serveur DNS bind9 (cache puis autorité sur la zone <code>monDomaine.lan</code> avec résolution inverse et deux sites web Apache), un serveur de messagerie complet (Postfix, Dovecot en POP3 et IMAP, Thunderbird) et un Wi-Fi centralisé avec un contrôleur Cisco 2504 et un DHCP qui indique le contrôleur aux bornes. Pour la supervision, j'ai activé les journaux de PostgreSQL (R310)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Ce sont les services de base d'une entreprise : sans DNS, pas de messagerie (enregistrement MX). Le Wi-Fi centralisé évite de configurer chaque borne une par une. Les journaux permettent de voir ce qui se passe et de retrouver une attaque ou une panne."
       ],
       [
        "Comment je l'ai fait",
        "DNS : <code>named-checkconf</code> et <code>named-checkzone</code> avant chaque redémarrage, tests avec <code>dig</code> (le temps de réponse passe de 41 ms à presque 0 à la 2ᵉ requête : le cache marche). Mail : test du dialogue SMTP à la main en telnet (HELO, MAIL FROM, RCPT TO, DATA). Wi-Fi : <code>isc-dhcp-server</code> avec l'option 43 qui donne l'IP du contrôleur en hexadécimal."
       ],
       [
        "Mes difficultés",
        "bind9 refusait de démarrer : en lisant <code>journalctl</code> et <code>named -g</code>, j'ai trouvé un « permission denied » sur <code>/etc/bind</code>. La configuration de Dovecot changeait selon sa version (2.3 ou 2.4). Pour le Wi-Fi, j'ai dû convertir l'IP du contrôleur en hexadécimal (f1:04:c0:1f:19:02)."
       ],
       [
        "Ce que j'en ai appris",
        "J'ai appris à lire les messages d'erreur et les journaux au lieu de tâtonner, et à toujours tester la configuration avant de redémarrer. Le flag <code>aa</code> de <code>dig</code> m'a montré que mon serveur faisait bien autorité sur la zone."
       ],
       [
        "Ce que je ferais autrement",
        "Je sécuriserais tout de suite la messagerie (IMAPS 993, POP3S 995) au lieu de rester en clair. Pour la supervision, je centraliserais les logs sur un serveur Syslog : c'est prévu dans la SAÉ 3.03."
       ]
      ],
      "proofs": [
       {
        "title": "R303 TP1 : Service DNS (bind9)",
        "pdf": "assets/pdf/but2/R303_TP1_DNS.pdf"
       },
       {
        "title": "R303 TP2 : Service de messagerie",
        "pdf": "assets/pdf/but2/R303_TP2_Messagerie.pdf"
       },
       {
        "title": "R301 TP4 : Wi-Fi centralisé",
        "pdf": "assets/pdf/but2/R301_TP4_WiFi_centralise.pdf"
       },
       {
        "title": "R310 TP2 : Sécurisation et supervision de PostgreSQL",
        "pdf": "assets/pdf/but2/R310_TP2_Securisation.pdf"
       }
      ]
     },
     {
      "code": "AC21.05",
      "title": "Identifier les réseaux opérateurs et l'architecture d'Internet",
      "sources": [
       "R306",
       "SAÉ 3.03"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R306, j'ai étudié et mesuré un réseau d'accès optique PON : fibres de plusieurs kilomètres, coupleur 1 vers 8, circulateur et multiplexeurs WDM. Dans la SAÉ 3.03, je modélise la partie opérateur : un routeur FAI relié à Internet, qui sert de lien entre le siège et la succursale."
       ],
       [
        "Pourquoi je l'ai fait",
        "Pour comprendre comment un client est réellement raccordé à Internet et ce qui se trouve entre son réseau et celui de l'opérateur."
       ],
       [
        "Comment je l'ai fait",
        "Mesures au wattmètre et à la source laser à 1310 et 1550 nm, avec une référence à 0 dB. Dans EVE-NG, le routeur FAI est relié au nuage Internet (Cloud0) et chaque site a une adresse publique."
       ],
       [
        "Mes difficultés",
        "Comprendre le rôle de chaque composant passif : le coupleur partage la puissance entre les abonnés, le WDM sépare les deux longueurs d'onde (montante et descendante sur la même fibre)."
       ],
       [
        "Ce que j'en ai appris",
        "Un réseau d'accès optique est entièrement passif entre le central et l'abonné : c'est le bilan de puissance qui décide si un abonné peut être raccordé."
       ],
       [
        "Ce que je ferais autrement",
        "Je compléterai cet AC avec la partie réseau mobile et les offres des opérateurs, que je n'ai pas encore abordées."
       ]
      ],
      "proofs": [
       {
        "title": "R306 : Photométrie sur un réseau PON",
        "pdf": "assets/pdf/but2/R306_Photometrie_PON.pdf"
       }
      ]
     },
     {
      "code": "AC21.06",
      "title": "Travailler en équipe",
      "sources": [
       "SAÉ 3.03",
       "SAÉ ROM TEL"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Dans la SAÉ 3.03, on a monté un lab EVE-NG partagé : une seule VM, avec des comptes par membre et un accès à distance via Tailscale pour ceux qui travaillent de chez eux. En SAÉ téléphonie, j'ai relié mon serveur Asterisk à celui de Tristan pour que nos téléphones s'appellent."
       ],
       [
        "Pourquoi je l'ai fait",
        "Les projets sont notés en groupe mais les questions sont individuelles : chacun doit comprendre toute la solution, pas seulement sa partie."
       ],
       [
        "Comment je l'ai fait",
        "Répartition des tâches selon le barème, guides pas à pas partagés sur le Drive, comptes rendus mis en commun. En téléphonie, on a dû se mettre d'accord sur les numéros (6607, 6609) et les déclarer chacun dans nos fichiers."
       ],
       [
        "Mes difficultés",
        "Travailler sur le même lab en même temps : on ne peut pas câbler un nœud allumé dans EVE-NG, il faut se coordonner. Certains comptes rendus d'équipe n'étaient pas complets et j'ai dû reprendre des parties."
       ],
       [
        "Ce que j'en ai appris",
        "Un bon guide écrit vaut mieux qu'une explication orale : il permet à chacun d'avancer seul. Me mettre d'accord avec les autres <em>avant</em> de configurer évite de tout refaire."
       ],
       [
        "Ce que je ferais autrement",
        "Je ferais un point rapide en début de séance pour dire qui fait quoi, et je vérifierais plus tôt ce que les autres ont fait pour pouvoir l'expliquer à l'oral."
       ]
      ],
      "proofs": []
     }
    ]
   },
   {
    "n": 3,
    "label": "Concevoir un réseau",
    "year": "BUT3",
    "acs": []
   }
  ]
 },
 "connect": {
  "name": "Connecter",
  "title": "Connecter les entreprises et les usagers",
  "icon": "bi-broadcast",
  "page": "Connect-details.html",
  "composantes": [
   "En communiquant avec le client et les différents acteurs impliqués, parfois en anglais",
   "En faisant preuve d'une démarche scientifique",
   "En choisissant les solutions et technologies adaptées",
   "En proposant des solutions respectueuses de l'environnement"
  ],
  "situations": [
   "Déploiement des supports et systèmes de transmission",
   "Mise en service et administration des équipements d'accès fixe ou mobile d'un opérateur de télécommunications",
   "Déploiement et administration des accès sans fil pour l'entreprise",
   "Déploiement des systèmes de communications"
  ],
  "levels": [
   {
    "n": 1,
    "label": "Découvrir les transmissions et la ToIP",
    "year": "BUT1",
    "acs": [
     {
      "code": "AC12.01",
      "title": "Mesurer, analyser et commenter les signaux",
      "sources": [
       "SAÉ 2.02"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En SAÉ 2.02, en binôme avec Augustin Denneulin, j'ai mesuré des signaux à l'analyseur de spectre GSP-730 : un signal de référence généré par un GBF, puis les stations de la bande FM à Béthune avec une antenne."
       ],
       [
        "Pourquoi je l'ai fait",
        "L'analyse spectrale permet de vérifier qu'un signal est conforme (bonne fréquence, bon niveau) et d'identifier les signaux présents dans une bande."
       ],
       [
        "Comment je l'ai fait",
        "Calcul théorique avant la mesure (0 dBm attendu), réglage du GBF (sinus 10 MHz, 632 mVpp), réglage de l'analyseur (fréquence centrale, span, niveau de référence, RBW), puis mesure avec les marqueurs : par exemple 88,008 MHz à −52 dBm."
       ],
       [
        "Mes difficultés",
        "J'ai mesuré −6,1 dBm au lieu de 0 dBm : le GBF était réglé en haute impédance alors que l'analyseur a une entrée 50 Ω. Le GSP-730 ne descend pas sous 150 kHz, donc impossible de mesurer directement un sinus à 1 kHz."
       ],
       [
        "Ce que j'en ai appris",
        "Toujours prévoir par le calcul ce que l'on doit voir avant de mesurer : c'est ce qui m'a permis d'expliquer l'écart de −6 dB."
       ],
       [
        "Ce que je ferais autrement",
        "Je vérifierais l'impédance de sortie du GBF dès le début de chaque mesure."
       ]
      ],
      "proofs": [
       {
        "title": "SAÉ 2.02 : Mesurer et caractériser un signal (diaporama)",
        "pdf": "assets/pdf/but1/SAE22_Analyse_Spectrale.pdf"
       }
      ]
     },
     {
      "code": "AC12.02",
      "title": "Caractériser des systèmes de transmissions élémentaires et découvrir la modélisation mathématique de leur fonctionnement",
      "sources": [
       "SAÉ 2.02"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Toujours en SAÉ 2.02, j'ai comparé l'analyseur à balayage et l'analyseur FFT (sous Simulink), puis étudié le filtrage numérique (passe-bas, passe-haut, passe-bande, coupe-bande)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Pour comprendre comment on modélise un signal et un filtre, et choisir le bon outil de mesure selon la fréquence du signal."
       ],
       [
        "Comment je l'ai fait",
        "Simulation sous Simulink d'un sinus à 10 Hz (62,83 rad/s) échantillonné à 1 kHz et analysé par FFT (méthode de Welch). Comparaison filtres analogiques (R, L, C) et numériques (équation aux différences)."
       ],
       [
        "Mes difficultés",
        "Convertir la fréquence en rad/s et choisir la bonne période d'échantillonnage pour que la FFT fonctionne."
       ],
       [
        "Ce que j'en ai appris",
        "Le théorème de Shannon limite la FFT : avec fe = 1 kHz, impossible d'observer France Inter, il faudrait fe > 175,6 MHz. C'est pourquoi l'analyseur à balayage reste indispensable en haute fréquence."
       ],
       [
        "Ce que je ferais autrement",
        "Je ferais une mesure réelle d'un filtre (bruit blanc en entrée) pour comparer avec la simulation."
       ]
      ],
      "proofs": [
       {
        "title": "SAÉ 2.02 : Mesurer et caractériser un signal (diaporama)",
        "pdf": "assets/pdf/but1/SAE22_Analyse_Spectrale.pdf"
       }
      ],
      "projet": {
       "text": "J'ai mis en place une chaîne de transmission radio LoRa : capteur de température DHT-20 sur un Arduino, module Dragino LA66 qui émet en OTAA toutes les 30 secondes, réception par ChirpStack puis publication en MQTT. Toute la chaîne fonctionne ; il restait le décodage de la charge utile (base64) dans ChirpStack.",
       "proofs": [
        {
         "title": "Chaîne IoT LoRa : code et services Docker",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Chaine_IoT_LoRa.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     },
     {
      "code": "AC12.03",
      "title": "Déployer des supports de transmission",
      "sources": [],
      "status": "todo",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Je n'ai pas encore de compte rendu dans mon dossier de première année pour cet apprentissage critique."
       ],
       [
        "Pourquoi je l'ai fait",
        ""
       ],
       [
        "Comment je l'ai fait",
        ""
       ],
       [
        "Mes difficultés",
        ""
       ],
       [
        "Ce que j'en ai appris",
        ""
       ],
       [
        "Ce que je ferais autrement",
        "À compléter avec une trace sur le câblage ou la fibre."
       ]
      ],
      "proofs": []
     },
     {
      "code": "AC12.04",
      "title": "Connecter les systèmes de ToIP",
      "sources": [
       "TP Téléphonie",
       "CTP Téléphonie"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En téléphonie, j'ai mis en place un serveur Asterisk et un serveur TFTP sur des machines virtuelles, puis connecté des téléphones IP Fanvil et Cisco pour passer des appels et laisser des messages vocaux."
       ],
       [
        "Pourquoi je l'ai fait",
        "La téléphonie sur IP remplace le réseau téléphonique classique en entreprise : il faut savoir enregistrer les postes et les faire communiquer."
       ],
       [
        "Comment je l'ai fait",
        "Réinitialisation des téléphones, déclaration de chaque poste dans Asterisk (adresse MAC, adresse IP, numéro), fichiers de configuration servis en TFTP, tests d'appel et de messagerie vocale."
       ],
       [
        "Mes difficultés",
        "Les erreurs « File not found » du serveur TFTP m'ont d'abord inquiété : c'étaient des fichiers de sécurité que les téléphones cherchent mais qui n'étaient pas nécessaires."
       ],
       [
        "Ce que j'en ai appris",
        "Chaque téléphone récupère sa configuration par TFTP grâce à son adresse MAC : il faut que le nom du fichier corresponde exactement."
       ],
       [
        "Ce que je ferais autrement",
        "Je préparerais à l'avance le tableau des téléphones (nom, adresse MAC, adresse IP, numéro) pour configurer plus vite le jour du contrôle pratique."
       ]
      ],
      "proofs": [
       {
        "title": "TP Téléphonie : Asterisk, TFTP et téléphones IP",
        "pdf": "assets/pdf/but1/TP_Telephonie_Asterisk.pdf"
       },
       {
        "title": "CTP Téléphonie : Asterisk et téléphones Fanvil / Cisco",
        "pdf": "assets/pdf/but1/CTP_Telephonie_Asterisk.pdf"
       }
      ],
      "projet": {
       "text": "Le pôle téléphonie était tenu par un camarade. De mon côté, j'ai préparé le réseau pour la voix (QoS « auto qos voip » sur les ports des téléphones et file prioritaire de 30 % pour le RTP sur le lien WAN) et j'ai réalisé la capture audio d'un appel : tcpdump, extraction RTP avec tshark, conversion avec sox.",
       "proofs": [
        {
         "title": "Configurations Cisco du réseau CFAN",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Configurations_Cisco.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     },
     {
      "code": "AC12.05",
      "title": "Communiquer avec un tiers (client, collaborateur...) et adapter son discours et sa langue à son interlocuteur",
      "sources": [
       "SAÉ 2.02"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En SAÉ 2.02, j'ai préparé avec mon binôme un diaporama séance par séance, puis nous l'avons présenté à l'oral."
       ],
       [
        "Pourquoi je l'ai fait",
        "Savoir expliquer clairement des mesures techniques et justifier ses réglages fait partie du métier, devant un client comme devant un jury."
       ],
       [
        "Comment je l'ai fait",
        "Quatre diapositives à la fin de chaque séance (consigne de l'enseignant), avec pour chaque partie : à quoi ça sert pour un R&T, ce que j'ai appris et les limites rencontrées."
       ],
       [
        "Mes difficultés",
        "Résumer une séance entière en quelques diapositives sans perdre les justifications des réglages."
       ],
       [
        "Ce que j'en ai appris",
        "Faire le bilan à chaque séance, et pas seulement à la fin, rend la présentation finale beaucoup plus simple à construire."
       ],
       [
        "Ce que je ferais autrement",
        "Je m'entraînerais davantage à l'oral avec mon binôme avant l'évaluation."
       ]
      ],
      "proofs": [
       {
        "title": "SAÉ 2.02 : Mesurer et caractériser un signal (diaporama)",
        "pdf": "assets/pdf/but1/SAE22_Analyse_Spectrale.pdf"
       }
      ],
      "projet": {
       "text": "Le projet s'est terminé par un Grand Oral devant le jury, et une partie se faisait en anglais : un appel et une présentation de la chaîne LoRa. Nous avons rédigé un dossier de synthèse commun pour que chacun puisse répondre sur toutes les parties.",
       "proofs": [
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        },
        {
         "title": "Planning du projet (Gantt)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Planning_Gantt.pdf"
        }
       ]
      }
     }
    ]
   },
   {
    "n": 2,
    "label": "Maîtriser les différentes composantes des solutions de connexion des entreprises et des usagers",
    "year": "BUT2",
    "acs": [
     {
      "code": "AC22.01",
      "title": "Déployer et caractériser des systèmes de transmissions complexes",
      "sources": [
       "R305 TP1",
       "SAÉ ROM TRANS",
       "R306"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Avec GNU Radio et une radio logicielle PlutoSDR à 433,92 MHz, j'ai émis et reçu des signaux en modulation AM, OOK, PM, BPSK et QPSK. En R306, j'ai caractérisé une liaison optique : atténuation des fibres, du coupleur, du circulateur et d'une liaison PON complète."
       ],
       [
        "Pourquoi je l'ai fait",
        "Pour voir concrètement ce qu'est une modulation (spectre, enveloppe, constellation) et pour savoir faire un bilan de liaison comme sur le terrain."
       ],
       [
        "Comment je l'ai fait",
        "Construction des graphes GNU Radio, mesure du taux de modulation sur l'enveloppe (m = (Max − Min)/(Max + Min)), calcul des débits (QPSK : 100 kbaud = 200 kbit/s). En optique : référence à 0 dB puis mesure de chaque élément, et calcul de l'atténuation linéique (≈ 0,30 dB/km à 1310 nm, ≈ 0,19 dB/km à 1550 nm) pour retrouver la longueur d'une fibre inconnue (≈ 4 à 5 km)."
       ],
       [
        "Mes difficultés",
        "J'ai fait plusieurs erreurs de méthode : une référence oubliée après un changement de longueur d'onde m'a donné 16,07 dB au lieu de 10,25 dB sur le coupleur, et des connecteurs sales donnaient 13,90 dB au lieu de 12,11 dB. Sous GNU Radio, la VM saturait à 100 % de CPU tant que je n'avais pas mis de bloc Throttle."
       ],
       [
        "Ce que j'en ai appris",
        "Une mesure qui ne colle pas avec la théorie doit faire douter du montage avant de douter de la théorie. J'ai compris pourquoi la BPSK résiste mieux au bruit que l'OOK (distance 2A au lieu de A) et pourquoi la QPSK double le débit dans la même bande."
       ],
       [
        "Ce que je ferais autrement",
        "Je ferais une check-list avant chaque mesure (référence, longueur d'onde sur les deux appareils, nettoyage) et je noterais l'incertitude de chaque valeur."
       ]
      ],
      "proofs": [
       {
        "title": "R305 TP1 : Modulations (GNU Radio, PlutoSDR)",
        "pdf": "assets/pdf/but2/R305_TP1_Modulations.pdf"
       },
       {
        "title": "R306 : Photométrie sur un réseau PON",
        "pdf": "assets/pdf/but2/R306_Photometrie_PON.pdf"
       }
      ]
     },
     {
      "code": "AC22.02",
      "title": "Mettre en place un accès distant sécurisé",
      "sources": [
       "SAÉ 3.03",
       "R303 TP2"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Pour la SAÉ 3.03, je mets en place l'administration à distance des équipements en SSH v2, autorisée seulement depuis le réseau ADMIN. Pour travailler sur le lab à plusieurs, on accède à EVE-NG à distance via Tailscale (réseau privé chiffré). En R303, j'ai testé les versions chiffrées de la messagerie (IMAPS, POP3S)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Telnet fait circuler les mots de passe en clair. Un accès distant doit être chiffré et limité aux bonnes personnes."
       ],
       [
        "Comment je l'ai fait",
        "SSH : nom de domaine, clé RSA, utilisateur local, puis ACL sur les lignes VTY. Pour IMAPS, test avec <code>openssl s_client -connect 192.31.25.12:993</code>, car telnet ne parle pas TLS."
       ],
       [
        "Mes difficultés",
        "Il faut prévoir l'ACL sans se couper soi-même l'accès. Les tests sont encore à faire sur la maquette finale."
       ],
       [
        "Ce que j'en ai appris",
        "La différence entre chiffrer le transport (SSH, TLS) et restreindre l'accès (ACL) : il faut les deux."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter après la démonstration de la SAÉ (test ADMIN accepté / PERSONNEL refusé)."
       ]
      ],
      "proofs": [
       {
        "title": "R303 TP2 : Service de messagerie",
        "pdf": "assets/pdf/but2/R303_TP2_Messagerie.pdf"
       }
      ]
     },
     {
      "code": "AC22.03",
      "title": "Mettre en place une connexion multi-site via un réseau opérateur",
      "sources": [
       "SAÉ 3.03"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Dans la SAÉ 3.03, je relie un siège et une succursale à travers un réseau opérateur simulé, avec une liaison chiffrée entre les deux sites. Tout le trafic Internet de la succursale doit sortir par le siège."
       ],
       [
        "Pourquoi je l'ai fait",
        "Une entreprise multi-sites veut que ses sites communiquent comme un seul réseau, sans que le trafic soit lisible sur Internet, et veut contrôler les accès Internet à un seul endroit."
       ],
       [
        "Comment je l'ai fait",
        "Plan d'adressage sans chevauchement (de type 10.site.vlan.0/24), routeur FAI, puis choix entre un VPN IPsec simple (crypto map) et du GRE over IPsec. Le NAT du siège doit aussi traduire les réseaux de la succursale."
       ],
       [
        "Mes difficultés",
        "Le piège principal : avec une crypto map classique, il faut faire passer Internet dans le tunnel, ce qui complique l'ACL. Ça me pousse vers GRE over IPsec, qui crée une vraie interface tunnel."
       ],
       [
        "Ce que j'en ai appris",
        "Un plan d'adressage pensé dès le départ (où l'adresse « parle ») évite les problèmes de routage et de VPN plus tard, et permet d'ajouter un site facilement."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter après la mise en place du tunnel (vérifications <code>show crypto isakmp sa</code>, <code>show crypto ipsec sa</code> et traceroute)."
       ]
      ],
      "proofs": []
     },
     {
      "code": "AC22.04",
      "title": "Administrer les réseaux d'accès des opérateurs",
      "sources": [
       "R306"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai mesuré un réseau d'accès optique PON en entier : chaque fibre, le coupleur 1 vers 8 sur ses 8 sorties, le circulateur dans tous les sens, puis trois liaisons complètes fibre + coupleur + WDM."
       ],
       [
        "Pourquoi je l'ai fait",
        "C'est le réseau qui raccorde les abonnés à la fibre. Savoir mesurer chaque élément permet de trouver d'où vient une perte et de vérifier qu'un raccordement respecte le budget optique."
       ],
       [
        "Comment je l'ai fait",
        "Source laser et wattmètre, référence à 0 dB à chaque changement de longueur d'onde. Calcul des pertes d'insertion (9,40 à 10,76 dB par voie pour un idéal de 9,03 dB), des pertes en excès (0,89 dB à 1310 nm), du rapport de couplage (≈ 12,5 % par voie) et de la directivité (> 63 dB)."
       ],
       [
        "Mes difficultés",
        "Une première mesure aberrante (0,05 dB sur une fibre de plusieurs km) venait d'un mauvais port. La sortie 1550 du WDM donnait 45 dB à 1310 nm : j'ai d'abord cru à une panne avant de comprendre que c'était le rôle du démultiplexeur."
       ],
       [
        "Ce que j'en ai appris",
        "Une liaison complète atténue toujours plus que la somme de ses éléments, à cause des connexions ajoutées (0,2 à 0,5 dB chacune). La propreté des connecteurs change vraiment le résultat (1,8 dB de gagné après nettoyage)."
       ],
       [
        "Ce que je ferais autrement",
        "Je ferais aussi une mesure à l'OTDR (réflectomètre) pour localiser les pertes, ce que le wattmètre ne permet pas."
       ]
      ],
      "proofs": [
       {
        "title": "R306 : Photométrie sur un réseau PON",
        "pdf": "assets/pdf/but2/R306_Photometrie_PON.pdf"
       }
      ]
     },
     {
      "code": "AC22.05",
      "title": "Organiser un projet pour répondre au cahier des charges",
      "sources": [
       "SAÉ 3.03",
       "SAÉ 3.02"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Pour la SAÉ 3.03, j'ai découpé le sujet en étapes à partir du barème et préparé des guides pas à pas pour le groupe. Pour la SAÉ 3.02, j'ai noté les exigences du client (l'enseignant) avant de coder."
       ],
       [
        "Pourquoi je l'ai fait",
        "Le sujet de la SAÉ 3.03 note la pertinence, la justification et le fonctionnement de chaque fonction : sans organisation, on risque de tout commencer et rien finir."
       ],
       [
        "Comment je l'ai fait",
        "Ordre de travail : plan d'adressage et matrice de flux sur papier, puis VLAN et routage, puis services faciles (DHCP, DNS, SSH), puis VPN, ACL, Wi-Fi, redondance, logs et QoS. Une check-list de démonstration de 13 tests."
       ],
       [
        "Mes difficultés",
        "Estimer le temps de chaque partie, et ne pas se lancer dans la configuration avant d'avoir un plan validé."
       ],
       [
        "Ce que j'en ai appris",
        "Repérer les points « faciles » du barème (4,5 points sur DHCP, DNS, SSH et logs) aide à sécuriser une base avant les parties difficiles."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter en fin de SAÉ : ce qui a été tenu ou non dans le planning."
       ]
      ],
      "proofs": []
     }
    ]
   },
   {
    "n": 3,
    "label": "Déployer une solution de connexion ou de communication sur IP",
    "year": "BUT3",
    "acs": []
   }
  ]
 },
 "code": {
  "name": "Programmer",
  "title": "Créer des outils et applications informatiques pour les R&T",
  "icon": "bi-code-slash",
  "page": "Code-details.html",
  "composantes": [
   "En étant à l'écoute des besoins du client",
   "En documentant le travail réalisé",
   "En utilisant les outils numériques à bon escient",
   "En choisissant les outils de développement adaptés",
   "En intégrant les problématiques de sécurité"
  ],
  "situations": [
   "Conception, déploiement et maintenance du système d'information d'une entreprise",
   "Automatisation du déploiement et de la maintenance des outils logiciels",
   "Développement d'outils informatiques à usage interne d'une équipe"
  ],
  "levels": [
   {
    "n": 1,
    "label": "S'intégrer dans un service informatique",
    "year": "BUT1",
    "acs": [
     {
      "code": "AC13.01",
      "title": "Utiliser un système informatique et ses outils",
      "sources": [
       "R202"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai utilisé les outils de virtualisation et de conteneurs : VirtualBox en interface graphique et en ligne de commande (<code>VBoxManage</code>), VMware ESXi et Docker (R202)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Ces outils permettent de créer rapidement des environnements de travail et de test sans abîmer sa propre machine."
       ],
       [
        "Comment je l'ai fait",
        "Gestion des disques virtuels, dossiers partagés, commandes Docker : <code>docker run</code>, <code>docker ps</code> et <code>docker ps -a</code>, ouverture d'un terminal dans un conteneur avec <code>-it</code>."
       ],
       [
        "Mes difficultés",
        "Comprendre pourquoi <code>docker ps</code> ne montrait rien : un conteneur s'arrête dès que son processus principal se termine."
       ],
       [
        "Ce que j'en ai appris",
        "<code>docker ps -a</code> liste aussi les conteneurs arrêtés. La ligne de commande permet d'automatiser ce que l'on fait à la souris."
       ],
       [
        "Ce que je ferais autrement",
        "J'écrirais un petit script pour créer mes VM de TP en ligne de commande."
       ]
      ],
      "proofs": [
       {
        "title": "R202 TP3 à TP5 : VirtualBox, VMware ESXi, Docker",
        "pdf": "assets/pdf/but1/R202_TP3-5_Virtualisation.pdf"
       }
      ]
     },
     {
      "code": "AC13.02",
      "title": "Lire, exécuter, corriger et modifier un programme",
      "sources": [
       "R209 TP4"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R209 TP4, j'ai lu le code PHP d'un petit site (tchat et connexion), exploité ses failles (XSS, vol de jeton JWT, injection SQL), puis corrigé le code pour les supprimer."
       ],
       [
        "Pourquoi je l'ai fait",
        "Lire du code pour y trouver une faille, puis le corriger, est la meilleure façon de comprendre pourquoi un programme doit être sécurisé."
       ],
       [
        "Comment je l'ai fait",
        "Injection d'un script dans le tchat, connexion sans mot de passe avec <code>' OR '1'='1</code>, puis correction avec des requêtes préparées (<code>prepare</code>) et <code>htmlspecialchars()</code>. J'ai aussi analysé un jeton JWT sur jwt.io."
       ],
       [
        "Mes difficultés",
        "Mettre en place l'environnement : Apache ne pouvait pas se connecter à MySQL avec le compte root, j'ai dû créer un utilisateur dédié à la base."
       ],
       [
        "Ce que j'en ai appris",
        "Après correction, les injections ne fonctionnent plus : on ne doit jamais insérer directement une saisie utilisateur dans une requête SQL ou dans une page."
       ],
       [
        "Ce que je ferais autrement",
        "Je testerais aussi d'autres formes d'attaque après la correction pour vérifier qu'elle est complète."
       ]
      ],
      "proofs": [
       {
        "title": "R209 TP4 : Introduction à la cybersécurité web",
        "pdf": "assets/pdf/but1/R209_TP4_Cybersecurite.pdf"
       }
      ]
     },
     {
      "code": "AC13.03",
      "title": "Traduire un algorithme, dans un langage et pour un environnement donné",
      "sources": [
       "Traitement de données"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En binôme avec Augustin Denneulin, j'ai écrit un programme Python qui récupère les données de réussite au bac sur data.gouv.fr et les affiche sous forme de classements et de graphiques."
       ],
       [
        "Pourquoi je l'ai fait",
        "Transformer une idée (« afficher les meilleurs et les pires départements ») en un programme qui fonctionne vraiment."
       ],
       [
        "Comment je l'ai fait",
        "Bibliothèques <code>pandas</code>, <code>requests</code> et <code>json</code>, téléchargement du fichier CSV, puis un menu : meilleurs départements (Top), pires (Flop), ou choix de ses départements, avec le type de graphique au choix."
       ],
       [
        "Mes difficultés",
        "Structurer le programme en menu pour que l'utilisateur puisse choisir sans modifier le code."
       ],
       [
        "Ce que j'en ai appris",
        "Découper le problème en étapes (récupérer, trier, afficher) avant d'écrire le code."
       ],
       [
        "Ce que je ferais autrement",
        "Je gérerais mieux les erreurs de saisie dans le menu."
       ]
      ],
      "proofs": [
       {
        "title": "Projet Traitement de données (Python)",
        "pdf": "assets/pdf/but1/Traitement_Donnees_Python.pdf"
       }
      ],
      "projet": {
       "text": "J'ai écrit en Python le service qui s'abonne au broker MQTT de la pépinière, lit chaque message du capteur (format T:23.4,H:45.1) et en extrait la température et l'humidité, avec une gestion d'erreur si le message est mal formé.",
       "proofs": [
        {
         "title": "Chaîne IoT LoRa : code et services Docker",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Chaine_IoT_LoRa.pdf"
        }
       ]
      }
     },
     {
      "code": "AC13.04",
      "title": "Connaître l'architecture et les technologies d'un site Web",
      "sources": [
       "R203 TP1",
       "R209",
       "R209 TP4"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai installé et configuré un serveur web Apache (R203 TP1), puis développé avec Flask, HTML, CSS et MySQL (R209), et étudié la sécurité d'un site web : failles XSS et injections SQL (R209 TP4)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Un site web repose sur un serveur, des pages, une application et une base de données : il faut connaître chaque brique pour le déployer et le sécuriser."
       ],
       [
        "Comment je l'ai fait",
        "Apache : dossier protégé par mot de passe et par groupe, limitation de bande passante vérifiée avec <code>wget</code> (environ 40 Ko/s). Flask : routes, templates Jinja2, connexion MySQL, jetons JWT."
       ],
       [
        "Mes difficultés",
        "J'ai dû ajouter <code>ServerName localhost</code> dans la configuration d'Apache. Sur le réseau de l'IUT, il fallait passer par le proxy pour installer Flask avec pip."
       ],
       [
        "Ce que j'en ai appris",
        "J'ai compris la séparation entre le serveur (Apache), l'application (Flask) et les données (MySQL)."
       ],
       [
        "Ce que je ferais autrement",
        "Je rassemblerais mes TP web dans un seul petit projet complet."
       ]
      ],
      "proofs": [
       {
        "title": "R203 TP1 : Serveur web Apache",
        "pdf": "assets/pdf/but1/R203_TP1_Apache.pdf"
       },
       {
        "title": "R209 : Notes de cours Flask, HTML, CSS, MySQL",
        "pdf": "assets/pdf/but1/R209_Notes_Flask.pdf"
       },
       {
        "title": "R209 TP4 : Introduction à la cybersécurité web",
        "pdf": "assets/pdf/but1/R209_TP4_Cybersecurite.pdf"
       }
      ]
     },
     {
      "code": "AC13.05",
      "title": "Choisir les mécanismes de gestion de données adaptés au développement de l'outil et argumenter ses choix",
      "sources": [
       "CTP BDD"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En contrôle pratique, j'ai créé sous PostgreSQL une base de gestion d'une bibliothèque : tables auteur, écrit, emprunt, étudiant et livre, reliées par des clés étrangères."
       ],
       [
        "Pourquoi je l'ai fait",
        "Une base relationnelle évite de dupliquer les informations et garantit que les données restent cohérentes entre elles."
       ],
       [
        "Comment je l'ai fait",
        "Création du schéma <code>ctp</code>, clés primaires, clés étrangères avec <code>ON UPDATE CASCADE</code> et <code>ON DELETE RESTRICT</code> ou <code>CASCADE</code> selon le cas, vérification avec <code>\\d</code> puis insertion de données."
       ],
       [
        "Mes difficultés",
        "Choisir pour chaque relation s'il faut supprimer en cascade ou interdire la suppression."
       ],
       [
        "Ce que j'en ai appris",
        "<code>RESTRICT</code> empêche de supprimer un enregistrement encore référencé par une autre table, <code>CASCADE</code> supprime aussi les lignes liées : c'est un choix à justifier selon le besoin."
       ],
       [
        "Ce que je ferais autrement",
        "Je dessinerais le schéma relationnel avant de créer les tables."
       ]
      ],
      "proofs": [
       {
        "title": "CTP Bases de données (PostgreSQL)",
        "pdf": "assets/pdf/but1/CTP_BDD_PostgreSQL.pdf"
       }
      ],
      "projet": {
       "text": "Pour stocker les mesures du capteur, j'ai choisi une table simple (température, humidité, horodatage automatique) dans une base MariaDB/MySQL lancée en conteneur, alimentée par le service MQTT. MQTT sépare la réception radio du traitement des données.",
       "proofs": [
        {
         "title": "Chaîne IoT LoRa : code et services Docker",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Chaine_IoT_LoRa.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     },
     {
      "code": "AC13.06",
      "title": "S'intégrer dans un environnement propice au développement et au travail collaboratif",
      "sources": [
       "Traitement de données",
       "SAÉ 2.02"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai mené deux projets en binôme avec Augustin Denneulin : le programme de traitement de données en Python et la SAÉ 2.02."
       ],
       [
        "Pourquoi je l'ai fait",
        "Travailler à deux demande de s'organiser et de partager le travail pour avancer en même temps."
       ],
       [
        "Comment je l'ai fait",
        "Pour le projet Python : planning sous forme de diagramme de Gantt, dossier de projet avec documentation, README, notice d'utilisation et fichier requirements.txt. Pour la SAÉ : diaporama complété à chaque séance."
       ],
       [
        "Mes difficultés",
        "Se répartir le travail sans que l'un attende l'autre."
       ],
       [
        "Ce que j'en ai appris",
        "Un README et un fichier de dépendances permettent à quelqu'un d'autre de lancer le projet facilement."
       ],
       [
        "Ce que je ferais autrement",
        "J'utiliserais un dépôt Git pour partager le code au lieu de s'envoyer des fichiers."
       ]
      ],
      "proofs": [
       {
        "title": "Projet Traitement de données (Python)",
        "pdf": "assets/pdf/but1/Traitement_Donnees_Python.pdf"
       },
       {
        "title": "SAÉ 2.02 : Mesurer et caractériser un signal (diaporama)",
        "pdf": "assets/pdf/but1/SAE22_Analyse_Spectrale.pdf"
       }
      ],
      "projet": {
       "text": "Projet à cinq, organisé en pôles (réseau, Windows Server, vidéosurveillance, téléphonie, site web), avec une matrice RACI pour répartir les responsabilités, un planning Gantt sur 8 jours et un dossier de synthèse commun pour l'oral.",
       "proofs": [
        {
         "title": "Planning du projet (Gantt)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Planning_Gantt.pdf"
        },
        {
         "title": "Dossier de synthèse du projet (toute l'équipe)",
         "pdf": "assets/pdf/pepiniere/Pepiniere_Dossier_Synthese.pdf"
        }
       ]
      }
     }
    ]
   },
   {
    "n": 2,
    "label": "Développer une application R&T",
    "year": "BUT2",
    "acs": [
     {
      "code": "AC23.01",
      "title": "Automatiser l'administration système avec des scripts",
      "sources": [
       "R310 TP2"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai automatisé la sauvegarde d'une base PostgreSQL : un export chaque nuit à 2 h, et la suppression automatique des sauvegardes de plus de 7 jours."
       ],
       [
        "Pourquoi je l'ai fait",
        "Une sauvegarde qui dépend de quelqu'un finit toujours par être oubliée. L'automatiser garantit qu'elle est faite, et la rotation évite de remplir le disque."
       ],
       [
        "Comment je l'ai fait",
        "<code>pg_dump</code> au format custom, mot de passe dans <code>~/.pgpass</code> (droits 600) pour que la tâche tourne sans intervention, deux lignes dans la <code>crontab</code>, vérification avec <code>crontab -l</code> et <code>ls -lh ~/backups</code>."
       ],
       [
        "Mes difficultés",
        "Le premier <code>pg_dump</code> échouait (« Peer authentication failed ») : il fallait passer par <code>-h localhost</code>. Le sujet donnait une ligne <code>find</code> sans horaire : j'ai repéré l'erreur et ajouté <code>30 2 * * *</code>. Dans cron, le <code>%</code> doit être échappé."
       ],
       [
        "Ce que j'en ai appris",
        "Au TP1, je n'avais pas réussi la sauvegarde et j'avais repris le compte rendu d'un camarade. Au TP2, je l'ai réussie seul et j'ai compris pourquoi : c'est une vraie progression."
       ],
       [
        "Ce que je ferais autrement",
        "J'ajouterais un journal et une alerte si la sauvegarde échoue, et je testerais régulièrement la restauration (<code>pg_restore</code>), sinon une sauvegarde ne prouve rien."
       ]
      ],
      "proofs": [
       {
        "title": "R310 TP2 : Sécurisation et supervision de PostgreSQL",
        "pdf": "assets/pdf/but2/R310_TP2_Securisation.pdf"
       }
      ]
     },
     {
      "code": "AC23.02",
      "title": "Développer une application à partir d'un cahier des charges donné",
      "sources": [
       "SAÉ 3.02",
       "R308 TP1"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R308, j'ai développé en Python orienté objet un gestionnaire de parc d'équipements réseau (classes <code>EquipementReseau</code> et <code>GestionnaireParc</code>). En SAÉ 3.02 (en cours), je développe un serveur de recherche qui permet à des collègues de chercher des mots dans des documents PDF, Excel ou Word."
       ],
       [
        "Pourquoi je l'ai fait",
        "La SAÉ répond à un besoin réel exprimé comme un client : « aider mes collègues à chercher des mots dans des documents ». Le TP R308 m'a donné les bases de la POO pour structurer ce code."
       ],
       [
        "Comment je l'ai fait",
        "R308 : attribut de classe pour l'identifiant unique, <code>@property</code> en lecture seule, <code>isinstance</code> pour vérifier les types, méthode <code>statistiques()</code>. SAÉ : choix entre Flask (web) et tkinter, code suivi sur GitLab, licence MIT, style PEP8, noms et commentaires en anglais, chemins relatifs."
       ],
       [
        "Mes difficultés",
        "Le cahier des charges impose aussi la qualité : connaître son code par cœur pour l'oral, garder un code simple et homogène et faire attention à l'usage de l'IA."
       ],
       [
        "Ce que j'en ai appris",
        "Le cahier des charges ne porte pas que sur les fonctions : la lisibilité, la licence et la documentation sont aussi des exigences du client."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter en fin de SAÉ (IHM choisie, bibliothèques utilisées pour lire les PDF et Excel)."
       ]
      ],
      "proofs": [
       {
        "title": "Extrait : classe EquipementReseau (R308 TP1)",
        "code": "class EquipementReseau:\n    compteur_id = 0                      # attribut de classe\n\n    def __init__(self, hostname, ip_address):\n        self.hostname = hostname\n        self.ip_address = ip_address\n        self.id = EquipementReseau.compteur_id\n        EquipementReseau.compteur_id += 1\n        self.statut = \"inactif\"\n\n    @property\n    def est_actif(self):                 # lecture seule\n        return self.statut == \"actif\""
       }
      ]
     },
     {
      "code": "AC23.03",
      "title": "Utiliser un protocole réseau pour programmer une application client/serveur",
      "sources": [
       "SAÉ 3.02",
       "R303 TP2"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Le serveur de la SAÉ 3.02 doit écouter sur un port et répondre à plusieurs clients en même temps (threads). Pour comprendre un protocole client/serveur, j'ai d'abord dialogué à la main avec un serveur SMTP en R303."
       ],
       [
        "Pourquoi je l'ai fait",
        "Avant de programmer un client/serveur, il faut savoir à quoi ressemble un échange : requête, code de réponse, fin de connexion."
       ],
       [
        "Comment je l'ai fait",
        "Dialogue SMTP en telnet sur le port 25 (HELO, MAIL FROM, RCPT TO, DATA, QUIT) en vérifiant les codes 220, 250 et 354. Pour la SAÉ : sockets Python et threads."
       ],
       [
        "Mes difficultés",
        "Comprendre le rôle des threads (un « processus léger » qui imite le parallélisme) pour qu'un client lent ne bloque pas les autres."
       ],
       [
        "Ce que j'en ai appris",
        "Un protocole applicatif, c'est un dialogue texte avec des codes de réponse : je peux reproduire ce principe dans mon propre serveur."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter quand le serveur de la SAÉ sera fonctionnel."
       ]
      ],
      "proofs": [
       {
        "title": "R303 TP2 : Service de messagerie",
        "pdf": "assets/pdf/but2/R303_TP2_Messagerie.pdf"
       }
      ]
     },
     {
      "code": "AC23.04",
      "title": "Installer, administrer un système de gestion de données",
      "sources": [
       "R310 TP1",
       "R310 TP2"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai installé PostgreSQL 18, créé des schémas et des tables liées par clé étrangère (TP1), puis sécurisé le service (TP2) : écoute en local seulement, mots de passe en scram-sha-256, rôles avec le moindre privilège, sauvegardes et journaux."
       ],
       [
        "Pourquoi je l'ai fait",
        "Une base de données contient des informations sensibles : elle doit être accessible seulement à ceux qui en ont besoin, et chacun ne doit avoir que les droits nécessaires."
       ],
       [
        "Comment je l'ai fait",
        "<code>postgresql.conf</code> (<code>listen_addresses = 'localhost'</code>, journalisation), <code>pg_hba.conf</code> (peer pour postgres en local, scram-sha-256 sinon), rôles <code>lecteur</code> (lecture) et <code>redacteur</code> (insertion et modification sans suppression). Test : <code>DELETE</code> refusé avec « permission denied »."
       ],
       [
        "Mes difficultés",
        "J'ai rencontré 8 écarts entre le sujet (écrit pour PostgreSQL 14) et la version installée (18) : chemin des fichiers, nom des logs, colonnes renommées… Le piège le plus subtil : <code>pg_hba.conf</code> applique la <em>première</em> ligne qui correspond, donc ma règle ajoutée en bas était ignorée. Et <code>GRANT ON ALL TABLES</code> ne donne pas les droits sur les séquences."
       ],
       [
        "Ce que j'en ai appris",
        "Une erreur s'analyse à partir de son message (peer, séquence, colonne) et pas par tâtonnement. Un sujet doit être vérifié contre la version réellement installée."
       ],
       [
        "Ce que je ferais autrement",
        "Je créerais un rôle par usage dès le début plutôt que d'utiliser <code>postgres</code> pour tout, et je documenterais chaque écart au fur et à mesure (je l'ai fait dans un tableau, et ça m'a beaucoup aidé)."
       ]
      ],
      "proofs": [
       {
        "title": "R310 TP1 : PostgreSQL, installation et administration",
        "pdf": "assets/pdf/but2/R310_TP1_PostgreSQL.pdf"
       },
       {
        "title": "R310 TP2 : Sécurisation et supervision de PostgreSQL",
        "pdf": "assets/pdf/but2/R310_TP2_Securisation.pdf"
       }
      ]
     },
     {
      "code": "AC23.05",
      "title": "Accéder à un ensemble de données depuis une application et/ou un site web",
      "sources": [
       "R308 TP2",
       "SAÉ 3.02"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "En R308 TP2, j'ai sauvegardé et rechargé des objets Python dans des fichiers (JSONL, CSV, Pickle), avec validation au chargement et gestion des erreurs. En SAÉ 3.02, l'application doit lire le contenu de fichiers PDF, Excel et Word."
       ],
       [
        "Pourquoi je l'ai fait",
        "Une application doit pouvoir retrouver ses données après un redémarrage, et refuser proprement un fichier corrompu au lieu de planter."
       ],
       [
        "Comment je l'ai fait",
        "Méthodes <code>from_str</code> (constructeur alternatif), exceptions personnalisées, <code>try/except/else/finally</code>. Exemple : une classe <code>AdresseIP</code> qui valide chaque octet et se sauvegarde en JSONL."
       ],
       [
        "Mes difficultés",
        "Bien choisir le format : JSON est lisible et sûr, Pickle est pratique mais ne doit jamais être chargé depuis une source inconnue."
       ],
       [
        "Ce que j'en ai appris",
        "Valider les données à l'entrée de l'application évite de propager une erreur dans tout le programme."
       ],
       [
        "Ce que je ferais autrement",
        "Prochaine étape : relier l'application à une base PostgreSQL (R310) plutôt qu'à des fichiers."
       ]
      ],
      "proofs": [
       {
        "title": "Extrait : chargement validé (R308 TP2)",
        "code": "def charger_jsonl(path):\n    ips = []\n    with open(path, \"r\", encoding=\"utf-8\") as f:\n        for line in f:\n            if line.strip():\n                # lève IPParseError si l'adresse est invalide\n                ips.append(AdresseIP.from_str(json.loads(line)[\"ip\"]))\n    return ips"
       }
      ]
     }
    ]
   },
   {
    "n": 3,
    "label": "Piloter un projet de développement d'une application R&T",
    "year": "BUT3",
    "acs": []
   }
  ]
 },
 "rapprocher": {
  "name": "Rapprocher",
  "title": "Gérer les infrastructures et les services des réseaux opérateurs",
  "icon": "bi-diagram-3",
  "page": "Rapprocher-details.html",
  "composantes": [
   "En respectant les règles métiers et les délais",
   "En assurant une communication optimale avec le client",
   "En mettant en place des processus opérationnels de gestion d'incidents",
   "En pilotant les acteurs terrain"
  ],
  "situations": [
   "Gestion des services d'un ensemble de clients entreprises d'un opérateur",
   "Gestion du déploiement de nouvelles infrastructures"
  ],
  "levels": [
   {
    "n": 1,
    "label": "Gérer les infrastructures des réseaux opérateurs",
    "year": "BUT2",
    "acs": [
     {
      "code": "AC24.01ROM",
      "title": "Administrer les réseaux d'accès fixes et mobiles",
      "sources": [
       "R306"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Partie fixe : j'ai mesuré et analysé un réseau d'accès optique PON (voir aussi AC22.04) en faisant le bilan de puissance de trois liaisons complètes."
       ],
       [
        "Pourquoi je l'ai fait",
        "Le bilan de puissance est ce qui permet à un opérateur de savoir si un abonné peut être raccordé et de diagnostiquer une ligne."
       ],
       [
        "Comment je l'ai fait",
        "Comparaison entre la somme théorique des éléments et la mesure réelle, à 1310 et 1550 nm."
       ],
       [
        "Mes difficultés",
        "Les écarts entre théorie et mesure (+0,4 à +2 dB) : il faut savoir les expliquer (connexions, courbures, WDM)."
       ],
       [
        "Ce que j'en ai appris",
        "Chaque connexion ajoutée a un coût en dB : un opérateur doit en limiter le nombre."
       ],
       [
        "Ce que je ferais autrement",
        "Partie mobile à compléter (pas encore abordée en cours)."
       ]
      ],
      "proofs": [
       {
        "title": "R306 : Photométrie sur un réseau PON",
        "pdf": "assets/pdf/but2/R306_Photometrie_PON.pdf"
       }
      ]
     },
     {
      "code": "AC24.02ROM",
      "title": "Virtualiser des services réseaux",
      "sources": [
       "SAÉ 3.03",
       "R303"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai virtualisé toute l'infrastructure de la SAÉ 3.03 dans EVE-NG : 3 routeurs et 4 switchs Cisco vIOS, des serveurs Debian (infrastructure, logs, vidéo, web) et des postes VPCS. En R303, chaque service (DNS, mail) tournait déjà dans des VM derrière un routeur virtuel (RT-Box)."
       ],
       [
        "Pourquoi je l'ai fait",
        "Virtualiser les fonctions réseau permet de tester une architecture complète sans matériel, de la sauvegarder et de la remettre à zéro."
       ],
       [
        "Comment je l'ai fait",
        "Une image par type d'équipement (<code>vios-</code>, <code>viosl2-</code>, <code>linux-</code>), RAM ajustée par nœud (de 256 à 768 Mo) pour tenir dans 16 Go, démarrage par phases."
       ],
       [
        "Mes difficultés",
        "Les ressources : tout démarrer d'un coup saturait la machine. Les switchs vIOS mettent 2 à 3 minutes à démarrer avec des messages d'erreur normaux, ce qui m'a fait croire à une panne."
       ],
       [
        "Ce que j'en ai appris",
        "Sur un équipement virtuel, il faut sauvegarder (<code>write</code>) après chaque modification, sinon tout est perdu à l'arrêt du nœud."
       ],
       [
        "Ce que je ferais autrement",
        "J'automatiserais le démarrage et la sauvegarde des configurations."
       ]
      ],
      "proofs": []
     },
     {
      "code": "AC24.03ROM",
      "title": "Décrire/comprendre l'architecture et les offres des opérateurs",
      "sources": [
       "R306"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai étudié l'architecture d'un réseau d'accès optique d'opérateur : fibre, coupleur qui partage le signal entre abonnés, multiplexage de deux longueurs d'onde sur la même fibre."
       ],
       [
        "Pourquoi je l'ai fait",
        "Pour comprendre ce qui se trouve entre le central de l'opérateur et la box du client."
       ],
       [
        "Comment je l'ai fait",
        "Mesures sur un rack reproduisant un PON, et analyse du rôle de chaque composant."
       ],
       [
        "Mes difficultés",
        "Faire le lien entre les composants mesurés en TP et une vraie offre commerciale (débit, partage entre abonnés)."
       ],
       [
        "Ce que j'en ai appris",
        "Le coupleur 1 vers 8 divise la puissance par 8 (≈ 9 dB) : c'est pourquoi un même port est partagé entre plusieurs abonnés."
       ],
       [
        "Ce que je ferais autrement",
        "À compléter avec les offres des opérateurs (FTTH, entreprises, mobile)."
       ]
      ],
      "proofs": [
       {
        "title": "R306 : Photométrie sur un réseau PON",
        "pdf": "assets/pdf/but2/R306_Photometrie_PON.pdf"
       }
      ]
     },
     {
      "code": "AC24.04ROM",
      "title": "Gérer le routage/commutation et les interconnexions",
      "sources": [
       "R301 TP1",
       "SAÉ 3.03"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Dans le réseau de campus du R301 TP1, j'ai configuré la commutation (VLAN 10, 20, 50, 60, ports d'accès et trunks), le routage inter-VLAN sur des switchs de niveau 3, la redondance de passerelle avec HSRP et l'interconnexion vers un serveur web public."
       ],
       [
        "Pourquoi je l'ai fait",
        "Une passerelle unique est un point de panne. Avec HSRP, deux switchs partagent une IP virtuelle : si l'un tombe, l'autre prend le relais."
       ],
       [
        "Comment je l'ai fait",
        "Sur chaque paire de DSW, une IP virtuelle par VLAN (10.10.0.1…) avec des priorités croisées 105/95 et <code>preempt</code> : DSW1 est actif pour le VLAN 10 et DSW2 pour le VLAN 20. La charge est donc répartie entre les deux."
       ],
       [
        "Mes difficultés",
        "Comprendre que les priorités doivent être <em>croisées</em> pour partager la charge, et que sans <code>preempt</code> l'équipement prioritaire ne reprend pas sa place à son retour."
       ],
       [
        "Ce que j'en ai appris",
        "La redondance se pense à tous les niveaux : liens doublés vers les deux switchs cœur, passerelle doublée, routage dynamique qui se recalcule."
       ],
       [
        "Ce que je ferais autrement",
        "Je testerais la bascule en direct (ping continu et coupure du switch actif) en comptant les paquets perdus : c'est prévu pour la démonstration de la SAÉ 3.03."
       ]
      ],
      "proofs": [
       {
        "title": "R301 TP1 : Réseau de campus (OSPF, VLAN, HSRP)",
        "pdf": "assets/pdf/but2/R301_TP1_Reseau_Campus.pdf"
       }
      ]
     },
     {
      "code": "AC24.05ROM",
      "title": "Automatiser la gestion des équipements réseaux",
      "sources": [],
      "status": "todo",
      "blocks": [
       [
        "Ce que j'ai fait",
        "Pas encore de trace pour cet AC."
       ],
       [
        "Pourquoi je l'ai fait",
        ""
       ],
       [
        "Comment je l'ai fait",
        ""
       ],
       [
        "Mes difficultés",
        ""
       ],
       [
        "Ce que j'en ai appris",
        ""
       ],
       [
        "Ce que je ferais autrement",
        "Piste : réutiliser mon gestionnaire de parc en Python (R308) pour envoyer des commandes aux équipements (par exemple avec Netmiko) et sauvegarder leurs configurations."
       ]
      ],
      "proofs": []
     }
    ]
   },
   {
    "n": 2,
    "label": "Administrer les services des opérateurs de télécommunications",
    "year": "BUT3",
    "acs": []
   }
  ]
 },
 "unifier": {
  "name": "Unifier",
  "title": "Gérer les communications unifiées et la vidéo sur Internet",
  "icon": "bi-telephone",
  "page": "Unifier-details.html",
  "composantes": [
   "En automatisant la gestion réseau des communications",
   "En sécurisant les infrastructures",
   "En gérant les interconnexions",
   "En assurant une communication optimale avec le client",
   "En respectant les règles métiers et les délais"
  ],
  "situations": [
   "Déploiement et administration des services de communication",
   "Administration des services multimédia"
  ],
  "levels": [
   {
    "n": 1,
    "label": "Mettre en œuvre le système de téléphonie de l'entreprise",
    "year": "BUT2",
    "acs": [
     {
      "code": "AC25.01ROM",
      "title": "Choisir une architecture et déployer des services de ToIP",
      "sources": [
       "SAÉ ROM TEL"
      ],
      "status": "ok",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai installé un serveur de téléphonie Asterisk sur une VM Ubuntu et configuré des softphones Linphone pour passer des appels sur IP."
       ],
       [
        "Pourquoi je l'ai fait",
        "Pour comprendre le fonctionnement d'un IPBX : enregistrement des postes, plan de numérotation, signalisation SIP."
       ],
       [
        "Comment je l'ai fait",
        "VM en mode pont (pour être joignable sur le réseau de la salle), <code>apt install asterisk</code>, configuration de <code>pjsip.conf</code> (transport UDP 5060, un endpoint, une auth et un aor par poste, codec ulaw) et de <code>extensions.conf</code> (contexte <code>[phones]</code>)."
       ],
       [
        "Mes difficultés",
        "Les téléphones s'enregistraient bien mais n'arrivaient pas à s'appeler : le plan de numérotation n'avait pas été rechargé."
       ],
       [
        "Ce que j'en ai appris",
        "Dans Asterisk, l'enregistrement (PJSIP) et le routage des appels (dialplan) sont deux choses séparées : il faut vérifier les deux (<code>pjsip show endpoints</code>, <code>dialplan show phones</code>)."
       ],
       [
        "Ce que je ferais autrement",
        "J'utiliserais des mots de passe robustes dès le départ : les nôtres étaient trop simples, et une attaque par force brute a réussi (voir AC25.02ROM)."
       ]
      ],
      "proofs": [
       {
        "title": "SAÉ ROM TEL : Serveur Asterisk et sécurité de la ToIP",
        "pdf": "assets/pdf/but2/SAE_ROM_TEL_Asterisk.pdf"
       }
      ]
     },
     {
      "code": "AC25.02ROM",
      "title": "Administrer un service de téléphonie pour l'entreprise",
      "sources": [
       "SAÉ ROM TEL"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai administré le serveur Asterisk en ligne de commande, relié mes postes à ceux d'un camarade, puis on a commencé à tester la sécurité du service : une attaque par force brute sur les comptes SIP a réussi."
       ],
       [
        "Pourquoi je l'ai fait",
        "Un service de téléphonie d'entreprise doit être disponible et protégé : un compte SIP piraté permet de passer des appels aux frais de l'entreprise."
       ],
       [
        "Comment je l'ai fait",
        "CLI Asterisk (<code>asterisk -rvvv</code>, <code>pjsip reload</code>, <code>dialplan reload</code>), ajout des numéros 6607 et 6609 dans nos deux configurations. Liste des menaces du cours répartie dans le groupe, avec l'objectif de filmer chaque attaque puis son échec une fois la protection en place."
       ],
       [
        "Mes difficultés",
        "Faire communiquer deux serveurs demandait que chacun déclare les postes de l'autre. La réussite de la force brute montre que nos mots de passe étaient trop faibles."
       ],
       [
        "Ce que j'en ai appris",
        "Le cycle attaque → protection → nouvelle attaque prouve concrètement qu'une protection fonctionne."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter : protections mises en place (fail2ban, mots de passe forts), puis tests de déni de service et d'usurpation d'identité prévus aux prochaines séances."
       ]
      ],
      "proofs": [
       {
        "title": "SAÉ ROM TEL : Serveur Asterisk et sécurité de la ToIP",
        "pdf": "assets/pdf/but2/SAE_ROM_TEL_Asterisk.pdf"
       }
      ]
     },
     {
      "code": "AC25.03ROM",
      "title": "Mettre en place une politique de QoS pour les applications",
      "sources": [
       "R301 TP2",
       "SAÉ 3.03"
      ],
      "status": "wip",
      "blocks": [
       [
        "Ce que j'ai fait",
        "J'ai marqué et classé du trafic prioritaire en R301 TP2 (IP precedence 5 / DSCP 40). Dans la SAÉ 3.03, je dois protéger le flux du réseau VIDEO quand le lien inter-sites est saturé."
       ],
       [
        "Pourquoi je l'ai fait",
        "La voix et la vidéo supportent mal les retards et les pertes : sans QoS, un gros téléchargement peut couper une communication."
       ],
       [
        "Comment je l'ai fait",
        "Méthode MQC : <code>class-map</code> (classer), <code>policy-map</code> (marquer puis prioriser), <code>service-policy</code> appliquée en sortie sur le lien le plus contraint (le WAN). Vérification avec <code>show policy-map interface</code>."
       ],
       [
        "Mes difficultés",
        "Packet Tracer gère mal la QoS : il faudra expliquer les limites du simulateur et ce que je ferais sur du vrai matériel."
       ],
       [
        "Ce que j'en ai appris",
        "La QoS s'applique là où il y a un goulot d'étranglement, en sortie de l'interface, et elle ne crée pas de bande passante : elle choisit qui passe en premier."
       ],
       [
        "Ce que je ferais autrement",
        "Section à compléter avec les compteurs de la classe VIDEO et un test de saturation."
       ]
      ],
      "proofs": [
       {
        "title": "R301 TP2 : Introduction à la QoS",
        "pdf": "assets/pdf/but2/R301_TP2_QoS.pdf"
       }
      ]
     }
    ]
   },
   {
    "n": 2,
    "label": "Administrer les communications unifiées et les services vidéo de l'entreprise",
    "year": "BUT3",
    "acs": []
   }
  ]
 }
};
