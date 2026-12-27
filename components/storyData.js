export function getStories(name, from) {
  const n = name.trim() || 'Baby';
  const f = from.trim() || 'Mumma & Papa';

  return [
    {
      id: 'star',
      badge: 'Bedtime',
      emoji: '✨',
      theme: 'star',
      title: {hinglish: 'Chhoti Star', english: 'Little Star'},
      subtitle: {
        hinglish: `${n} aur aasmaan ke chamakte dost`,
        english: `${n} and the twinkling sky`,
      },
      coverTitle: {
        hinglish: `${n} aur Chhoti Star`,
        english: `${n} & the Little Star`,
      },
      pages: {
        hinglish: [
          {
            heading: 'Aasmaan mein ek chhoti si star thi',
            text: `Har raat woh khidki se ${n} ko dekh kar softly chamakti thi jaise keh rahi ho, "Hello!"`,
            scene: 'star-window',
          },
          {
            heading: 'Ek raat woh neeche utar aayi',
            text: `Star ne ${n} ke gaal par halki si chamak rakhi, aur ${n} khilkhila kar hans pade.`,
            scene: 'star-smile',
          },
          {
            heading: 'Dono ne sapno ki sair ki',
            text: 'Narm badalon ke beech se hote hue unhone saare taaron ko good night bola.',
            scene: 'star-clouds',
          },
          {
            heading: 'Phir aayi meethi neend',
            text: `Star wapas aasmaan mein chali gayi, aur ${n} muskuraate hue gehri neend so gaye.`,
            scene: 'star-sleep',
          },
        ],
        english: [
          {
            heading: 'A tiny star lived in the sky',
            text: `Every night she peeked through the window and twinkled softly at ${n}, saying "Hello!"`,
            scene: 'star-window',
          },
          {
            heading: 'One night she floated right down',
            text: `She sprinkled a gentle shimmer on ${n}’s cheek, and ${n} burst into the sweetest giggle.`,
            scene: 'star-smile',
          },
          {
            heading: 'Together they drifted through dreams',
            text: 'Floating across fluffy clouds, they waved goodnight to every sleepy star along the way.',
            scene: 'star-clouds',
          },
          {
            heading: 'And then came sweet sleep',
            text: `The little star tucked herself back into the sky while ${n} smiled softly into dreamland.`,
            scene: 'star-sleep',
          },
        ],
      },
      ending: {
        hinglish: `Good night, ${n}. Tum hamesha sabse chamakte star ho.`,
        english: `Good night, ${n}. You will always be our brightest star.`,
      },
      dedication: {hinglish: `Pyaar ke saath   ${f}`, english: `With all our love   ${f}`},
    },
    {
      id: 'garden',
      badge: 'Playful',
      emoji: '🦋',
      theme: 'garden',
      title: {hinglish: 'Bagh ki Sair', english: 'Garden Walk'},
      subtitle: {
        hinglish: 'Phool, titli aur dher saari masti',
        english: 'Flowers, butterflies, and giggles',
      },
      coverTitle: {
        hinglish: `${n} ki Bagh ki Sair`,
        english: `${n}’s Garden Adventure`,
      },
      pages: {
        hinglish: [
          {
            heading: 'Subah-subah dhoop khil gayi',
            text: `Bagh mein laal, peele aur gulaabi phool ${n} ko dekh kar lehraane lage.`,
            scene: 'garden-sun',
          },
          {
            heading: 'Ek pyaari titli dost ban gayi',
            text: `Woh udd kar ${n} ki naak ke paas aayi, aur ${n} ne taali baja kar uska swagat kiya.`,
            scene: 'garden-butterfly',
          },
          {
            heading: 'Chidiya ne gaana sunaya',
            text: 'Chee-chee ki dhun sunte hi hawa thandi ho gayi aur saara bagh hans pada.',
            scene: 'garden-birds',
          },
          {
            heading: 'Ghar aakar sabko kahani sunayi',
            text: `${n} ne aankhon se hi sab bata diya kitna maza aaya aaj ki sair mein!`,
            scene: 'garden-home',
          },
        ],
        english: [
          {
            heading: 'Golden sunshine woke the garden',
            text: `Bright pink, yellow, and peach flowers swayed gently as soon as they spotted ${n}.`,
            scene: 'garden-sun',
          },
          {
            heading: 'A tiny butterfly stopped to say hi',
            text: `She fluttered right near ${n}’s nose, and ${n} clapped happily at her new friend.`,
            scene: 'garden-butterfly',
          },
          {
            heading: 'Little birds sang a morning tune',
            text: 'A soft breeze danced through the leaves while the garden filled with cheerful chirps.',
            scene: 'garden-birds',
          },
          {
            heading: 'Home again with happy eyes',
            text: `Back home, ${n} told the whole adventure with one big, unmistakable smile.`,
            scene: 'garden-home',
          },
        ],
      },
      ending: {
        hinglish: `Duniya ke sabse pyaare phool ke liye   ${n}.`,
        english: `For the sweetest bloom in our garden   ${n}.`,
      },
      dedication: {hinglish: `Hamesha khush raho   ${f}`, english: `Always keep blooming   ${f}`},
    },
    {
      id: 'moon',
      badge: 'Lullaby',
      emoji: '🌙',
      theme: 'moon',
      title: {hinglish: 'Chand Mama', english: 'Uncle Moon'},
      subtitle: {
        hinglish: 'Badal ki gaadi aur meethi lori',
        english: 'A cloud ride and gentle lullaby',
      },
      coverTitle: {
        hinglish: `${n} aur Chand Mama`,
        english: `${n} & Uncle Moon`,
      },
      pages: {
        hinglish: [
          {
            heading: 'Chand mama ne aawaz lagayi',
            text: `"Aao ${n}, aaj badal ki narm gaadi mein thodi si sair karein!"`,
            scene: 'moon-call',
          },
          {
            heading: 'Hawa ke jhonkon ne lori gaayi',
            text: 'Neela aasmaan aur chandi ki roshni mein sab kuch shant aur pyaara lag raha tha.',
            scene: 'moon-ride',
          },
          {
            heading: 'Chhoti si jhapki ka waqt hua',
            text: `Chand mama ne apne aanchal se halki si chaandni ${n} par bichha di.`,
            scene: 'moon-glow',
          },
          {
            heading: 'Subah suraj ne Good Morning bola',
            text: `Naye din ki pehli kiran ${n} ki pyaari si muskaan dekh kar khush ho gayi.`,
            scene: 'moon-morning',
          },
        ],
        english: [
          {
            heading: 'Uncle Moon called softly',
            text: `"Come along, ${n}! Let’s take a cozy ride on the fluffiest cloud tonight."`,
            scene: 'moon-call',
          },
          {
            heading: 'The evening breeze hummed a lullaby',
            text: 'Under silver moonlight and deep indigo skies, the whole world felt calm and safe.',
            scene: 'moon-ride',
          },
          {
            heading: 'Time for the softest little nap',
            text: `Uncle Moon tucked a blanket of gentle moonlight warmly around ${n}.`,
            scene: 'moon-glow',
          },
          {
            heading: 'Morning sun said "Good morning!"',
            text: `The very first sunbeam brightened right up when it saw ${n}’s sleepy morning smile.`,
            scene: 'moon-morning',
          },
        ],
      },
      ending: {
        hinglish: `Meethe sapne, ${n}. Kal phir naya khel hoga.`,
        english: `Sweet dreams, ${n}. Tomorrow brings a brand-new giggle.`,
      },
      dedication: {hinglish: `Dher saara pyaar   ${f}`, english: `So much love   ${f}`},
    },
    {
      id: 'bingo',
      badge: 'Giggles',
      emoji: '🎵',
      theme: 'bingo',
      title: {hinglish: 'BINGO Dost', english: 'BINGO Song'},
      subtitle: {
        hinglish: 'Taali, dhun aur rona band!',
        english: 'Claps, rhythm, and instant smiles',
      },
      coverTitle: {
        hinglish: `${n} ka BINGO Gaana`,
        english: `${n}’s BINGO Song`,
      },
      pages: {
        hinglish: [
          {
            heading: 'Thoda sa moody tha aaj din',
            text: `Kabhi-kabhi ${n} ka mann bas thode se pyaar aur dhyaan ka hota hai.`,
            scene: 'bingo-mood',
          },
          {
            heading: 'Phir BINGO gaana baj utha!',
            text: `B-I-N-G-O! Pehli hi beat sunte hi ${n} ke kaan khade ho gaye.`,
            scene: 'bingo-music',
          },
          {
            heading: 'Sabne mil kar taali bajayi',
            text: `Ghar ke sab log jhoomne lage, aur ${n} ne apni best dance smile de di.`,
            scene: 'bingo-clap',
          },
          {
            heading: 'Rona band, smile shuru!',
            text: `Ek chhota sa gaana aur ${n} ka poora mood phir se chamak utha.`,
            scene: 'bingo-happy',
          },
        ],
        english: [
          {
            heading: 'A tiny bit fussy today',
            text: `Sometimes even the happiest baby, like ${n}, just wants a little extra magic.`,
            scene: 'bingo-mood',
          },
          {
            heading: 'Then the BINGO song came on!',
            text: `B-I-N-G-O! At the very first note, ${n} perked right up and listened closely.`,
            scene: 'bingo-music',
          },
          {
            heading: 'Everyone clapped to the beat',
            text: `Hands clapped, shoulders bounced, and ${n} brought out the biggest happy grin.`,
            scene: 'bingo-clap',
          },
          {
            heading: 'Tears gone, smiles back!',
            text: `One cheerful little song and ${n}’s whole bright sunshine mood was right back.`,
            scene: 'bingo-happy',
          },
        ],
      },
      ending: {
        hinglish: `Keep smiling, ${n} tumhari hansi sabse pyaari dhun hai.`,
        english: `Keep smiling, ${n} your laugh is our favourite song.`,
      },
      dedication: {hinglish: `Hamesha gungunaate raho   ${f}`, english: `With happy claps   ${f}`},
    },
  ];
}
