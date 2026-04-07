/* ============================================================
   UNIDAD — Content Data
   All bilingual content for 50-days, enemies-remedies, prayers
   ============================================================ */

const SECTIONS = [
  {
    id: 'unity',
    icon: '🕊️',
    label: { es: 'Historias de Unidad', en: 'Unity Stories' },
    days: [1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]
  },
  {
    id: 'forgiveness',
    icon: '🤝',
    label: { es: 'El Perdón Une', en: 'Forgiveness Unites' },
    days: [17,18,19,20]
  },
  {
    id: 'purpose',
    icon: '🎯',
    label: { es: 'El Propósito Une', en: 'Purpose Unites' },
    days: [21,22,23,24]
  },
  {
    id: 'generosity',
    icon: '🙌',
    label: { es: 'La Generosidad Une', en: 'Generosity Unites' },
    days: [25,26,27]
  },
  {
    id: 'prayer',
    icon: '🙏',
    label: { es: 'La Oración Une', en: 'Prayer Unites' },
    days: [28,29,30,31]
  },
  {
    id: 'conflict',
    icon: '⚠️',
    label: { es: 'Cuando la Unidad se Quiebra', en: 'When Unity Breaks' },
    days: [32,33,34,35,36,37,38,39,40,41,42,43]
  },
  {
    id: 'guided',
    icon: '📖',
    label: { es: 'Oraciones Guiadas', en: 'Guided Prayers' },
    days: [44,45,46,47,48,49,50,51,52]
  }
];

const DAYS = {
  1: {
    ref: 'Hechos 2 / Acts 2',
    title: { es: 'Pentecostés', en: 'Pentecost' },
    text: {
      es: 'Creyentes de muchas lenguas entienden el evangelio. La iglesia nace unida, en un solo espíritu, bajo el fuego del Espíritu Santo.',
      en: 'Believers from many languages understand the gospel. The church is born united, in one spirit, under the fire of the Holy Spirit.'
    }
  },
  2: {
    ref: 'Nehemías 3–4 / Nehemiah 3–4',
    title: { es: 'Nehemías reconstruye el muro', en: 'Nehemiah Rebuilds the Wall' },
    text: {
      es: 'Familias trabajan juntas, cada una en su tramo, enfrentando la oposición con fe y determinación. Unidos terminan lo que solos nunca habrían podido.',
      en: 'Families work together, each on their section, facing opposition with faith and determination. United they finish what alone they never could have.'
    }
  },
  3: {
    ref: '1 Corintios 12 / 1 Corinthians 12',
    title: { es: 'El cuerpo de Cristo', en: 'The Body of Christ' },
    text: {
      es: 'Pablo describe manos, pies, ojos: cada parte necesaria. El ojo no puede decirle a la mano "no te necesito." Sin unidad, el cuerpo no puede funcionar.',
      en: 'Paul describes hands, feet, eyes: every part necessary. The eye cannot tell the hand "I don\'t need you." Without unity, the body cannot function.'
    }
  },
  4: {
    ref: 'Juan 17:20–23 / John 17:20–23',
    title: { es: 'Jesús ora por unidad', en: 'Jesus Prays for Unity' },
    text: {
      es: 'Pide que sus seguidores sean uno como Él y el Padre son uno. Esta es su oración antes de la cruz — la unidad de la iglesia es su deseo más profundo.',
      en: 'He asks that his followers be one as He and the Father are one. This is his prayer before the cross — the unity of the church is his deepest desire.'
    }
  },
  5: {
    ref: 'Hechos 4:32–35 / Acts 4:32–35',
    title: { es: 'Los primeros cristianos comparten', en: 'The First Christians Share' },
    text: {
      es: '"Un solo corazón y alma." Venden propiedades y reparten según la necesidad de cada uno. La unidad se hace visible en la mesa y en la bolsa.',
      en: '"One heart and soul." They sell property and distribute according to each one\'s need. Unity becomes visible at the table and in the wallet.'
    }
  },
  6: {
    ref: 'Marcos 2:1–12 / Mark 2:1–12',
    title: { es: 'Amigos que bajan al paralítico', en: 'Friends Lower the Paralyzed Man' },
    text: {
      es: 'Cuatro se ponen de acuerdo, quitan el techo y llevan a su amigo hasta los pies de Jesús. La fe de unos alcanza lo que ninguno podía lograr solo.',
      en: 'Four agree, remove the roof, and bring their friend to the feet of Jesus. The faith of some reaches what none could achieve alone.'
    }
  },
  7: {
    ref: 'Éxodo 17:8–13 / Exodus 17:8–13',
    title: { es: 'Moisés, Aarón y Hur', en: 'Moses, Aaron, and Hur' },
    text: {
      es: 'Mientras Moisés ora con los brazos en alto, otros los sostienen. Cuando bajan sus manos, Israel retrocede; cuando están en alto, avanza. Juntos ganan la batalla.',
      en: 'While Moses prays with arms raised, others hold them up. When his hands drop, Israel retreats; when they are raised, Israel advances. Together they win the battle.'
    }
  },
  8: {
    ref: 'Hechos 18:26 / Acts 18:26',
    title: { es: 'Priscila y Aquila', en: 'Priscilla and Aquila' },
    text: {
      es: 'Esta pareja enseña unida a Apolos, con amor y precisión, completando lo que le faltaba. La colaboración conyugal y ministerial como testimonio vivo.',
      en: 'This couple teaches Apollos together, with love and precision, completing what he lacked. Conjugal and ministerial collaboration as a living testimony.'
    }
  },
  9: {
    ref: 'Hechos 12:5–17 / Acts 12:5–17',
    title: { es: 'La iglesia ora por Pedro', en: 'The Church Prays for Peter' },
    text: {
      es: 'Muchos reunidos en oración constante. Dios responde: abre la cárcel y Pedro queda libre. La oración colectiva mueve lo que la fuerza individual no puede.',
      en: 'Many gathered in constant prayer. God answers: opens the prison and Peter is set free. Collective prayer moves what individual strength cannot.'
    }
  },
  10: {
    ref: 'Génesis 45 / Genesis 45',
    title: { es: 'José reconciliado con sus hermanos', en: 'Joseph Reconciled with His Brothers' },
    text: {
      es: 'Después de años de traición y dolor, el perdón abre el camino. "Dios lo encaminó para bien." Comen juntos a la misma mesa — la unidad restaurada es posible.',
      en: 'After years of betrayal and pain, forgiveness opens the way. "God meant it for good." They eat together at the same table — restored unity is possible.'
    }
  },
  11: {
    ref: 'Ester 4:15–17 / Esther 4:15–17',
    title: { es: 'Ester y el pueblo ayunan juntos', en: 'Esther and the People Fast Together' },
    text: {
      es: 'Unidos en propósito, ayunan tres días. Sin comer ni beber. La unidad de su fe y su acción conjunta salva a toda una nación.',
      en: 'United in purpose, they fast three days. Without food or water. The unity of their faith and joint action saves an entire nation.'
    }
  },
  12: {
    ref: 'Salmo 133 / Psalm 133',
    title: { es: 'Cuán bueno y delicioso', en: 'How Good and Pleasant' },
    text: {
      es: '"¡Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía!" El salmista celebra la unidad como aceite que desciende y rocío que refresca — un regalo del cielo.',
      en: '"How good and pleasant it is when God\'s people live together in unity!" The psalmist celebrates unity as oil that anoints and dew that refreshes — a gift from heaven.'
    }
  },
  13: {
    ref: '2 Corintios 8–9 / 2 Corinthians 8–9',
    title: { es: 'Ofrendas para Jerusalén', en: 'Offerings for Jerusalem' },
    text: {
      es: 'Varias iglesias colaboran en una colecta para los hermanos necesitados. La generosidad cruza fronteras denominacionales y une el cuerpo de Cristo.',
      en: 'Several churches collaborate in a collection for needy brothers. Generosity crosses denominational borders and unites the body of Christ.'
    }
  },
  14: {
    ref: 'Hechos 1:14 / Acts 1:14',
    title: { es: 'Los 120 en el aposento alto', en: 'The 120 in the Upper Room' },
    text: {
      es: '"Perseveraban unánimes en oración." La unidad en la espera preparó el terreno para Pentecostés. Antes del fuego, estuvo la oración unida.',
      en: '"They devoted themselves unanimously to prayer." Unity in waiting prepared the ground for Pentecost. Before the fire, there was united prayer.'
    }
  },
  15: {
    ref: 'Juan 17 / John 17',
    title: { es: 'Jesús ora para que reflejemos su unidad', en: 'Jesus Prays We Reflect His Unity' },
    text: {
      es: 'La unidad de la iglesia es testigo ante el mundo de quién es Cristo. "Para que el mundo crea" — la misión depende de que estemos unidos.',
      en: 'The unity of the church is a witness to the world of who Christ is. "So that the world may believe" — the mission depends on our being united.'
    }
  },
  16: {
    ref: '1 Corintios 12 / 1 Corinthians 12',
    title: { es: 'Un cuerpo, partes diferentes', en: 'One Body, Different Parts' },
    text: {
      es: 'Pablo insiste: la diversidad es la fuerza. No todos iguales — todos necesarios. La unidad no aplana los dones, los coordina.',
      en: 'Paul insists: diversity is the strength. Not all alike — all necessary. Unity does not flatten gifts, it coordinates them.'
    }
  },
  17: {
    ref: 'Génesis 37; 45 / Genesis 37; 45',
    title: { es: 'José y sus hermanos', en: 'Joseph and His Brothers' },
    text: {
      es: 'Lo vendieron como esclavo. Años después, él los perdona: "Dios lo encaminó para bien." El perdón no justifica la herida — abre el camino de regreso a la familia.',
      en: 'They sold him as a slave. Years later, he forgives them: "God meant it for good." Forgiveness does not justify the wound — it opens the road back to family.'
    }
  },
  18: {
    ref: 'Lucas 15:11–32 / Luke 15:11–32',
    title: { es: 'El hijo pródigo', en: 'The Prodigal Son' },
    text: {
      es: 'El padre corre a recibirlo sin reproches. El hermano mayor lucha con la gracia. El perdón no espera una disculpa perfecta — sale corriendo a buscar al que está lejos.',
      en: 'The father runs to receive him without reproach. The older brother struggles with grace. Forgiveness does not wait for a perfect apology — it runs to find the one who is far.'
    }
  },
  19: {
    ref: 'Juan 21:15–19 / John 21:15–19',
    title: { es: 'Jesús restaura a Pedro', en: 'Jesus Restores Peter' },
    text: {
      es: 'Tres negaciones, tres preguntas de amor. Jesús no descarta a Pedro; lo restaura: "Apacienta mis ovejas." El que falló puede volver a liderar.',
      en: 'Three denials, three questions of love. Jesus does not discard Peter; he restores him: "Feed my sheep." The one who failed can lead again.'
    }
  },
  20: {
    ref: '1 Timoteo 1:12–16 / 1 Timothy 1:12–16',
    title: { es: 'Pablo recibe misericordia', en: 'Paul Receives Mercy' },
    text: {
      es: 'Persiguió a los cristianos. Pero recibió gracia y lo cuenta abiertamente. El que fue enemigo de la iglesia se convierte en su más ferviente edificador.',
      en: 'He persecuted Christians. But he received grace and tells it openly. The one who was the church\'s enemy becomes its most fervent builder.'
    }
  },
  21: {
    ref: 'Ester 4:14 / Esther 4:14',
    title: { es: 'Ester — Para esta hora', en: 'Esther — For Such a Time' },
    text: {
      es: '"¿Quién sabe si para esta hora has llegado?" El propósito claro convierte el miedo en valentía y une a todo un pueblo en ayuno y acción.',
      en: '"Who knows if you have come for such a time as this?" Clear purpose turns fear into courage and unites an entire people in fasting and action.'
    }
  },
  22: {
    ref: 'Nehemías 2:17–18 / Nehemiah 2:17–18',
    title: { es: 'Nehemías convoca al pueblo', en: 'Nehemiah Calls the People' },
    text: {
      es: '"Venid y edifiquemos." El propósito compartido convierte extraños en compañeros de construcción. Cuando todos saben por qué trabajan, el muro se levanta.',
      en: '"Come, let us build." Shared purpose turns strangers into fellow builders. When everyone knows why they work, the wall rises.'
    }
  },
  23: {
    ref: 'Jueces 7 / Judges 7',
    title: { es: 'Los 300 de Gedeón', en: 'Gideon\'s 300' },
    text: {
      es: 'Dios reduce el ejército para que el propósito sea claro: la victoria es de Dios, no de la fuerza humana. Menos personas, mayor claridad, victoria total.',
      en: 'God reduces the army so the purpose is clear: victory belongs to God, not to human strength. Fewer people, greater clarity, total victory.'
    }
  },
  24: {
    ref: 'Mateo 28:19–20 / Matthew 28:19–20',
    title: { es: 'La Gran Comisión', en: 'The Great Commission' },
    text: {
      es: '"Id y haced discípulos de todas las naciones." Un propósito que ha unido generaciones enteras de creyentes a través de los siglos y las fronteras.',
      en: '"Go and make disciples of all nations." A purpose that has united entire generations of believers across the centuries and borders.'
    }
  },
  25: {
    ref: 'Hechos 4:32–35 / Acts 4:32–35',
    title: { es: 'La iglesia primitiva comparte', en: 'The Early Church Shares' },
    text: {
      es: 'Venden propiedades y reparten según la necesidad. La generosidad hace visible la unidad en la mesa. Nadie tenía necesidad entre ellos.',
      en: 'They sell properties and distribute according to need. Generosity makes unity visible at the table. No one was in need among them.'
    }
  },
  26: {
    ref: '2 Corintios 8:1–4 / 2 Corinthians 8:1–4',
    title: { es: 'Colecta para Jerusalén', en: 'Collection for Jerusalem' },
    text: {
      es: 'Iglesias pobres dan con alegría desbordante. Pablo destaca la gracia de Dios que los mueve: la generosidad no nace del bolsillo sino del corazón transformado.',
      en: 'Poor churches give with overflowing joy. Paul highlights God\'s grace moving them: generosity is born not from the wallet but from the transformed heart.'
    }
  },
  27: {
    ref: 'Marcos 12:41–44 / Mark 12:41–44',
    title: { es: 'La viuda y la ofrenda', en: 'The Widow\'s Offering' },
    text: {
      es: 'Poco dinero, gran confianza. Jesús lo señala como modelo: dio todo lo que tenía. La generosidad sin reservas construye unidad con Dios y con los demás.',
      en: 'Little money, great trust. Jesus points to it as a model: she gave all she had. Unreserved generosity builds unity with God and with others.'
    }
  },
  28: {
    ref: 'Hechos 1:14 / Acts 1:14',
    title: { es: 'El aposento alto', en: 'The Upper Room' },
    text: {
      es: '120 personas "unánimes en oración." Antes del fuego de Pentecostés, estuvo la oración unida. La unidad en la espera es preparación para la unción.',
      en: '120 people "unanimously in prayer." Before the fire of Pentecost, there was united prayer. Unity in waiting is preparation for anointing.'
    }
  },
  29: {
    ref: 'Hechos 12:5–12 / Acts 12:5–12',
    title: { es: 'La iglesia ora por Pedro', en: 'The Church Prays for Peter' },
    text: {
      es: 'Un grupo reunido en oración ferviente mientras Pedro estaba en prisión. Dios abre la cárcel. La oración colectiva cambia situaciones imposibles.',
      en: 'A group gathered in fervent prayer while Peter was in prison. God opens the prison. Collective prayer changes impossible situations.'
    }
  },
  30: {
    ref: 'Mateo 26:36–41 / Matthew 26:36–41',
    title: { es: 'Getsemaní', en: 'Gethsemane' },
    text: {
      es: 'Jesús pide a sus discípulos velar y orar con Él en su hora más oscura. La oración en compañía fortalece. Nadie debería orar solo en la crisis.',
      en: 'Jesus asks his disciples to watch and pray with him in his darkest hour. Prayer in company strengthens. No one should pray alone in the crisis.'
    }
  },
  31: {
    ref: 'Hechos 16:25 / Acts 16:25',
    title: { es: 'Pablo y Silas en prisión', en: 'Paul and Silas in Prison' },
    text: {
      es: 'Oran y cantan a medianoche. El terremoto abre las puertas. La oración unida convierte la celda en un lugar de adoración y la cadena en libertad.',
      en: 'They pray and sing at midnight. The earthquake opens the doors. United prayer turns the cell into a place of worship and the chain into freedom.'
    }
  },
  32: {
    ref: 'Génesis 11:1–9 / Genesis 11:1–9',
    title: { es: '⚠️ Torre de Babel', en: '⚠️ Tower of Babel' },
    text: {
      es: 'El orgullo colectivo se vuelve ambición descontrolada. Dios confunde las lenguas y dispersa. Lo que pudo ser colaboración se convirtió en rivalidad.',
      en: 'Collective pride becomes uncontrolled ambition. God confuses the languages and scatters them. What could have been collaboration became rivalry.'
    }
  },
  33: {
    ref: 'Génesis 4 / Genesis 4',
    title: { es: '⚠️ Caín y Abel', en: '⚠️ Cain and Abel' },
    text: {
      es: 'La envidia rompe la hermandad. Nace la violencia. Lo que comenzó como una ofrenda termina en tragedia cuando el resentimiento no se confronta a tiempo.',
      en: 'Envy breaks brotherhood. Violence is born. What began as an offering ends in tragedy when resentment is not confronted in time.'
    }
  },
  34: {
    ref: 'Números 16 / Numbers 16',
    title: { es: '⚠️ Coré, Datán y Abiram', en: '⚠️ Korah, Dathan, and Abiram' },
    text: {
      es: '"¿Por qué os tenéis por más que nosotros?" La rebelión contra el liderazgo puesto por Dios desestabiliza al pueblo entero y termina en juicio.',
      en: '"Why do you exalt yourselves above us?" Rebellion against God-appointed leadership destabilizes the entire people and ends in judgment.'
    }
  },
  35: {
    ref: '1 Corintios 1:10–13 / 1 Corinthians 1:10–13',
    title: { es: '⚠️ División en Corinto', en: '⚠️ Division in Corinth' },
    text: {
      es: '"Yo soy de Pablo, yo de Apolos." Los celos y las facciones hieren el cuerpo. El sectarismo hace pedazos lo que Cristo unió con su sangre.',
      en: '"I am of Paul, I of Apollos." Jealousy and factions wound the body. Sectarianism tears apart what Christ united with his blood.'
    }
  },
  36: {
    ref: '1 Samuel 18–19 / 1 Samuel 18–19',
    title: { es: '⚠️ Saúl contra David', en: '⚠️ Saul Against David' },
    text: {
      es: 'Los celos del rey fracturan el palacio y la amistad. Lo que comenzó como admiración termina en persecución. El éxito ajeno no debe volverse amenaza.',
      en: 'The king\'s jealousy fractures the palace and friendship. What began as admiration ends in persecution. Another\'s success must not become a threat.'
    }
  },
  37: {
    ref: '1 Reyes 12 / 1 Kings 12',
    title: { es: '⚠️ Rehoboam y el reino dividido', en: '⚠️ Rehoboam and the Divided Kingdom' },
    text: {
      es: 'La arrogancia del rey parte a Israel en dos. Un consejo necio y una respuesta dura tienen consecuencias generacionales. El orgullo divide lo que Dios unió.',
      en: 'The king\'s arrogance splits Israel in two. A foolish counsel and a harsh answer have generational consequences. Pride divides what God united.'
    }
  },
  38: {
    ref: 'Hechos 5:1–11 / Acts 5:1–11',
    title: { es: '⚠️ Ananías y Safira', en: '⚠️ Ananias and Sapphira' },
    text: {
      es: 'La mentira sobre la ofrenda rompe la confianza en la iglesia naciente. La hipocresía es una grieta peligrosa en el cuerpo que, si no se trata, se expande.',
      en: 'The lie about the offering breaks trust in the newborn church. Hypocrisy is a dangerous crack in the body that, if untreated, spreads.'
    }
  },
  39: {
    ref: 'Romanos 14; 1 Corintios 8 / Romans 14; 1 Cor 8',
    title: { es: '⚠️ Disputa por la comida', en: '⚠️ Dispute Over Food' },
    text: {
      es: 'Los "fuertes" hieren a los "débiles." La libertad sin amor divide. El conocimiento que infla destruye; el amor que edifica construye la unidad.',
      en: 'The "strong" wound the "weak." Freedom without love divides. Knowledge that puffs up destroys; love that builds up constructs unity.'
    }
  },
  40: {
    ref: 'Génesis 37 / Genesis 37',
    title: { es: '⚠️ Envidia entre hermanos', en: '⚠️ Envy Among Brothers' },
    text: {
      es: 'La envidia, la mentira y la venta de José: la unidad familiar estalla. Pero Dios ya estaba tejiendo silenciosamente la restauración que vendría años después.',
      en: 'Envy, lies, and the sale of Joseph: family unity shatters. But God was already silently weaving the restoration that would come years later.'
    }
  },
  41: {
    ref: 'Hechos 15:36–41 / Acts 15:36–41',
    title: { es: '⚠️ Pablo y Bernabé se separan', en: '⚠️ Paul and Barnabas Part Ways' },
    text: {
      es: 'Desacuerdo fuerte por Juan Marcos. Se separan. Pero Dios usa ambos equipos. Aun en el conflicto, si el corazón es recto, la misión puede avanzar.',
      en: 'Sharp disagreement over John Mark. They separate. But God uses both teams. Even in conflict, if the heart is right, the mission can advance.'
    }
  },
  42: {
    ref: 'Éxodo 32 / Exodus 32',
    title: { es: '⚠️ El becerro de oro', en: '⚠️ The Golden Calf' },
    text: {
      es: 'La impaciencia y la presión del grupo rompen la fidelidad. Moisés aún no bajaba y ya habían cedido. El miedo a esperar puede destruir lo que la fe estaba construyendo.',
      en: 'Impatience and peer pressure break faithfulness. Moses had not yet come down and they had already given in. Fear of waiting can destroy what faith was building.'
    }
  },
  43: {
    ref: 'Santiago 3–4 / James 3–4',
    title: { es: '⚠️ La lengua sin freno', en: '⚠️ The Unbridled Tongue' },
    text: {
      es: 'La lengua sin freno divide comunidades enteras. Santiago advierte: fuego pequeño, bosque grande. El chisme destruye en minutos lo que tomó años construir.',
      en: 'An unbridled tongue divides entire communities. James warns: small fire, great forest. Gossip destroys in minutes what took years to build.'
    }
  },
  44: {
    ref: 'Génesis 19:1 / Genesis 19:1',
    title: { es: 'Corazón hospitalario', en: 'A Hospitable Heart' },
    prayer: {
      es: 'Oremos para que tengamos un corazón hospitalario y abracemos al hombre de paz. Que recibamos al mensajero de Dios con gozo, con esmero, con ánimo para cuidar de él, como lo hizo Lot con los ángeles.',
      en: 'Let us pray that we have a hospitable heart and embrace the man of peace. That we receive God\'s messenger with joy, with care, with the spirit to look after him, as Lot did with the angels.'
    }
  },
  45: {
    ref: 'Éxodo 7:1–2 / Exodus 7:1–2',
    title: { es: 'Colaboración ministerial', en: 'Ministerial Collaboration' },
    prayer: {
      es: 'Oremos para que haya colaboración en cada ministerio. Que sirvamos según los dones y el llamado recibidos, como Aarón y Moisés, y cumplamos juntos la misión.',
      en: 'Let us pray for collaboration in every ministry. That we serve according to the gifts and calling received, like Aaron and Moses, and fulfill the mission together.'
    }
  },
  46: {
    ref: 'Filipenses 2:3–4 / Philippians 2:3–4',
    title: { es: 'Humildad sin vanagloria', en: 'Humility Without Vainglory' },
    prayer: {
      es: 'Nada hagamos por contienda o por vanagloria; antes bien, sirvamos con humildad, estimando a cada uno de los demás como superiores a nosotros mismos.',
      en: 'Let us do nothing out of selfish ambition or vain conceit; rather, let us serve with humility, considering others better than ourselves.'
    }
  },
  47: {
    ref: 'Filipenses 2:2 / Philippians 2:2',
    title: { es: 'Un mismo sentir', en: 'One Mind and Heart' },
    prayer: {
      es: 'Oramos por crecer en el amor fraternal, superando toda diferencia. Que tengamos un mismo sentir, un mismo amor, unidos en propósito y corazón.',
      en: 'We pray to grow in brotherly love, overcoming every difference. That we may have the same mind, the same love, united in purpose and heart.'
    }
  },
  48: {
    ref: 'Jueces 4:4–6 / Judges 4:4–6',
    title: { es: 'Animar a otros a servir', en: 'Encouraging Others to Serve' },
    prayer: {
      es: 'Oremos para que ayudemos a otros a cumplir la encomienda que el Señor les ha dado. Que animemos a otros como lo hizo Débora con Barac. Pidamos al Señor que nos ayude a alentar e inspirar a otros a servir.',
      en: 'Let us pray that we help others fulfill the commission God has given them. That we encourage others as Deborah encouraged Barak. Let us ask the Lord to help us inspire and motivate others to serve.'
    }
  },
  49: {
    ref: 'Génesis 37:4 / Genesis 37:4',
    title: { es: 'Contra el pleito y la envidia', en: 'Against Strife and Envy' },
    prayer: {
      es: 'Pidamos al Señor que entre el pueblo de Dios no prospere el pleito, la envidia ni las discordias. Que nada de esto nos separe del amor de Cristo y de los unos por los otros.',
      en: 'Let us ask the Lord that among God\'s people, strife, envy, and discord may not prevail. That none of these things separate us from the love of Christ and for one another.'
    }
  },
  50: {
    ref: 'Esdras 1:5 / Ezra 1:5',
    title: { es: 'Espíritu de comunión', en: 'Spirit of Communion' },
    prayer: {
      es: 'Desatamos el espíritu de comunión entre el pueblo como en tiempos de Esdras: cada jefe de familia trabajó en unidad para edificar la casa del Señor. Desatamos espíritu de edificar, fortalecer y apoyar el crecimiento de otros.',
      en: 'We release the spirit of communion among the people as in the days of Ezra: each family leader worked in unity to build the house of the Lord. We release a spirit of building up, strengthening, and supporting the growth of others.'
    }
  },
  51: {
    ref: 'Colosenses 3:13 / Colossians 3:13',
    title: { es: 'Soportar, sobrellevar y perdonar', en: 'Bear With, Carry, and Forgive' },
    prayer: {
      es: 'Oremos pidiendo al Padre que tengamos la capacidad de soportar, sobrellevar y perdonar a nuestros hermanos, para mantener la unidad, para vivir en comunidad honrando a nuestro Dios.',
      en: 'Let us pray asking the Father that we have the capacity to bear with, carry the burdens of, and forgive our brothers and sisters — to maintain unity, to live in community honoring our God.'
    }
  },
  52: {
    ref: 'Génesis 33 / Genesis 33',
    title: { es: 'Reconciliación', en: 'Reconciliation' },
    prayer: {
      es: 'Oremos y promovamos la reconciliación como Jacob y Esaú. Que el encuentro de hermanos separados sea de abrazos, no de espadas. La gloria sea para el Señor.',
      en: 'Let us pray and promote reconciliation like Jacob and Esau. May the meeting of separated brothers be of embraces, not swords. Glory be to the Lord.'
    }
  }
};

/* --- ENEMIES & REMEDIES ---------------------------------- */
const ENEMIES = [
  {
    icon: '👑',
    title: { es: 'Orgullo', en: 'Pride' },
    desc: { es: 'La raíz de toda división: cuando el "yo" es más grande que el "nosotros."', en: 'The root of all division: when "I" is bigger than "we."' },
    ref: 'Babel (Gén 11); Rehoboam (1 Rey 12)'
  },
  {
    icon: '😤',
    title: { es: 'Envidia', en: 'Envy' },
    desc: { es: 'El éxito ajeno se siente como una amenaza personal.', en: 'Another\'s success feels like a personal threat.' },
    ref: 'Caín & Abel (Gén 4); Saúl & David (1 Sam 18)'
  },
  {
    icon: '🤥',
    title: { es: 'Mentira / Hipocresía', en: 'Lies / Hypocrisy' },
    desc: { es: 'Una mentira en la iglesia destruye la confianza que tardó años en construirse.', en: 'One lie in the church destroys trust that took years to build.' },
    ref: 'Ananías & Safira (Hch 5)'
  },
  {
    icon: '⚔️',
    title: { es: 'Sectarismo', en: 'Sectarianism' },
    desc: { es: '"Yo soy de Pablo… yo de Apolos." Las facciones dividen lo que Cristo unió.', en: '"I am of Paul… I of Apollos." Factions divide what Christ united.' },
    ref: 'Corinto (1 Cor 1:10-13)'
  },
  {
    icon: '✊',
    title: { es: 'Rebeldía', en: 'Rebellion' },
    desc: { es: 'Resistir el liderazgo que Dios ha puesto desestabiliza a toda la comunidad.', en: 'Resisting the leadership God has placed destabilizes the entire community.' },
    ref: 'Coré (Núm 16)'
  },
  {
    icon: '🗣️',
    title: { es: 'Chisme', en: 'Gossip' },
    desc: { es: 'Fuego pequeño, bosque grande. El chisme destruye en minutos lo que tardó años crecer.', en: 'Small fire, great forest. Gossip destroys in minutes what took years to grow.' },
    ref: 'Santiago 3'
  }
];

const REMEDIES = [
  {
    icon: '🤗',
    title: { es: 'Perdón', en: 'Forgiveness' },
    desc: { es: 'José abraza a sus hermanos después de años de dolor. El perdón restaura lo que el pecado rompió.', en: 'Joseph embraces his brothers after years of pain. Forgiveness restores what sin broke.' },
    ref: 'José (Gén 45)'
  },
  {
    icon: '🙇',
    title: { es: 'Humildad', en: 'Humility' },
    desc: { es: 'Jesús se arrodilla y lava los pies de sus discípulos. El que sirve es el más grande.', en: 'Jesus kneels and washes his disciples\' feet. The one who serves is the greatest.' },
    ref: 'Juan 13:14-15'
  },
  {
    icon: '💯',
    title: { es: 'Verdad', en: 'Truth' },
    desc: { es: 'Una comunidad sincera donde nadie necesita fingir. La verdad duele pero sana.', en: 'A sincere community where no one needs to pretend. Truth hurts but heals.' },
    ref: 'Hechos 5; Ef 4:15'
  },
  {
    icon: '🎯',
    title: { es: 'Propósito común', en: 'Common Purpose' },
    desc: { es: '"Edifiquemos" — cuando todos saben hacia dónde van, las diferencias se vuelven complementarias.', en: '"Let us build" — when everyone knows where they are going, differences become complementary.' },
    ref: 'Nehemías 2:17-18'
  },
  {
    icon: '👂',
    title: { es: 'Escucha activa', en: 'Active Listening' },
    desc: { es: 'Pronto para oír, tardo para hablar, tardo para airarse. El que escucha bien, une.', en: 'Quick to hear, slow to speak, slow to anger. The one who listens well, unites.' },
    ref: 'Santiago 1:19'
  },
  {
    icon: '🙏',
    title: { es: 'Oración juntos', en: 'Praying Together' },
    desc: { es: 'Los que oran juntos permanecen juntos. La oración unánime es el cemento de la unidad.', en: 'Those who pray together stay together. Unanimous prayer is the cement of unity.' },
    ref: 'Hechos 1:14'
  }
];

const PAIRS = [
  { icon: '🗺️', names: { es: 'Caleb & Josué', en: 'Caleb & Joshua' }, desc: { es: 'Dos espías con fe en medio del miedo colectivo.', en: 'Two spies with faith in the midst of collective fear.' } },
  { icon: '🏔️', names: { es: 'Moisés & Josué', en: 'Moses & Joshua' }, desc: { es: 'El mentor prepara al sucesor para llevar la misión más lejos.', en: 'The mentor prepares the successor to carry the mission further.' } },
  { icon: '⚡', names: { es: 'Pedro & Juan', en: 'Peter & John' }, desc: { es: 'Fortaleza y profundidad, juntos en el templo y en la misión.', en: 'Strength and depth, together in the temple and on mission.' } },
  { icon: '📜', names: { es: 'Pablo & Timoteo', en: 'Paul & Timothy' }, desc: { es: 'El apóstol invierte en el joven líder con paciencia y amor.', en: 'The apostle invests in the young leader with patience and love.' } },
  { icon: '🍞', names: { es: 'David & Mefiboset', en: 'David & Mephibosheth' }, desc: { es: 'La gracia del rey alcanza al más olvidado de la familia enemiga.', en: 'The king\'s grace reaches the most forgotten of the enemy\'s family.' } },
  { icon: '🔥', names: { es: 'Elías & Eliseo', en: 'Elijah & Elisha' }, desc: { es: 'El manto del profeta se pasa de generación en generación.', en: 'The prophet\'s mantle is passed from generation to generation.' } }
];
