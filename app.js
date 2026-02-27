/* ================================================
   GAME AURA BY RAJ – MAIN APP SCRIPT
   ================================================ */

'use strict';

// ─── UNICODE FONT TRANSFORMS ───────────────────────
const UNICODE_FONTS = [
  x => x, // 0 Normal
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x1D400); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x1D41A); return c; }).join(''), // Bold
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x1D434); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x1D44E); return c; }).join(''), // Italic
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x1D670); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x1D68A); return c; }).join(''), // Mono
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x1D56C); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x1D586); return c; }).join(''), // Fraktur
  x => [...x].map(c => { const m='ᴀʙᴄᴅᴇꜰɢʜɪᴊᴋʟᴍɴᴏᴘQʀꜱᴛᴜᴠᴡxʏᴢ'; const o=c.toLowerCase().codePointAt(0)-97; return (o>=0&&o<26)?m[o]:c; }).join(''), // Small Caps
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x24B6); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x24D0); return c; }).join(''), // Bubble
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x1D4D0); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x1D4EA); return c; }).join(''), // Script/Cursive
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0x1D538); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0x1D552); return c; }).join(''), // Double-struck
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return String.fromCodePoint(o-65+0xFF21); if(o>=97&&o<=122) return String.fromCodePoint(o-97+0xFF41); return c; }).join(''), // Fullwidth
  x => [...x].map(c => { const m='ᵃᵇᶜᵈᵉᶠᵍʰⁱʲᵏˡᵐⁿᵒᵖqʳˢᵗᵘᵛʷˣʸᶻ'; const o=c.toLowerCase().codePointAt(0)-97; return (o>=0&&o<26)?m[o]:c; }).join(''), // Superscript tiny
  x => [...x].map(c => { const o=c.codePointAt(0); if(o>=65&&o<=90) return c.toUpperCase()+'\u0332'; if(o>=97&&o<=122) return c+'\u0332'; return c; }).join(''), // Wide underline
  x => [...x].map(c => c+'\u0308').join(''), // Gothic dots
];

// ─── NAME DATASETS ─────────────────────────────────
const NAME_DATA = {
  royal: ['Shadow King','Thunder Prince','Dark Emperor','Royal Blade','Elite Monarch','Crimson Lord','Golden Throne','Iron Dynasty','Mystic Crown','Eternal Sultan','Regal Falcon','Sovereign Ace','Velvet King','Noble Ghost','Sacred Knight','Galactic Throne','Crystal Crown','Obsidian King','Azure Duke','Twilight Prince'],
  attitude: ['Don\'t Care','Silent Killer','Toxic Vibes','Ice Cold','Boss Mode','Wild Card','Lone Wolf','Savage Heart','No Rules','Raw Energy','Rage Unleashed','Zero Fear','Brutal Zone','Badass Entry','Mad Rage','Cold Blooded','Untamed Soul','Reckless Spirit','Ruthless Boy','Power Surge'],
  cute: ['Sparkle Kitty','Candy Dream','Honey Bun','Fairy Dust','Sugar Plum','Sweet Chaos','Petal Storm','Bubblegum Sky','Daisy Pop','Starlight Baby','Cotton Candy','Rainbow Wish','Lovebug','Precious Gem','Angel Dimple','Cloud Nine','Blush Rose','Cinnamon Roll','Cherry Pop','Vanilla Twist'],
  pro: ['Pro Player','Elite Sniper','Ace Commander','Master Chief','Tactical God','Zone Dominator','Ranked Beast','Tournament King','Meta God','Esports Pro','Headshot Wizard','Strategy Ace','Kill Master','Zero Miss','Drop Zone Pro','Champion Mindset','Victory Seeker','Grind Mode','Clutch King','MVP Player'],
  clan: ['Death Squad','Ghost Clan','Alpha Force','Shadow Legion','Iron Wolves','Storm Raiders','Night Hawks','Dragon Clan','Cyber Warriors','Phoenix Elite','Apex Predators','Dark Alliance','Venom Squad','Strike Team','War Eagles','Code Red Clan','Silent Force','Thunder Pack','Raid Brotherhood','Chaos Crew'],
  boys: ['Dark Rider','Street King','Rebel Soul','Night Rider','Urban Legend','Beast Mode','Steel Wolf','Shadow Boy','Alpha Male','Silent Storm','Power House','Rage Boy','Wild Spirit','Lone Ranger','Chaos Master','Thunder Boy','Iron Will','Speed Demon','Night Hawk','Smoke Signal'],
  girls: ['Moon Princess','Rose Thorns','Glitter Bomb','Venom Girl','Ice Queen','Wild Rose','Fierce Angel','Storm Girl','Neon Goddess','Dark Blossom','Twisted Angel','Crystal Witch','Savage Queen','Pink Venom','Night Bloom','Star Rebel','Honey Badger','Silk Poison','Diamond Dust','Purple Rain'],
  love: ['Forever Us','Heart Strings','Soul Mate','Love Drunk','Eternal Bond','Sweet Devotion','Heart Lock','Together Forever','Endless Love','Pure Heart','Dream Lover','My Everything','Love Struck','Heart Hunter','Cupid Arrow','Love Spell','Heart Flame','Rose Promise','Love Junkie','Twin Souls'],
  sad: ['Broken Wings','Lost Soul','Fading Light','Empty Heart','Silent Tears','Pain Within','Shattered','Gone Too Soon','Hollow Eyes','Forgotten Dream','Dark Emotions','Invisible Pain','Crying Star','Numb Inside','Faded Memory','Lost in Thought','Haunted Past','Bleeding Heart','Sleepless Night','Storm Within'],
  aesthetic: ['Neon Dream','Pastel Chaos','Soft Focus','Velvet Sky','Ethereal Glow','Aurora Drift','Cosmic Haze','Lavender Mist','Digital Bloom','Pixel Garden','Cloud Aesthetic','Ghost Light','Soft Decay','Pretty Dark','Void Aesthetic','Dreamy Static','Aura Soft','Glitch Art','Soft Punk','Neo Pastel'],
  anime: ['Naruto Mode','Akatsuki','Nezuko San','Gojo Satoru','Eren Titan','Dark Sasuke','Demon Slayer','One Punch','Death Note','Jujutsu Kai','Itachi Eye','Bankai Mode','Chakra Master','Soul Reaper','Zero Two','Dragon Ball','Mikasa Blade','Tanjiro Fire','Lelouch Vi','Kaneki Ken'],
  mythical: ['Dragon Soul','Phoenix Reborn','Kraken Rise','Titan Blood','Thunder God','Shadow Demon','Ancient Wizard','Frost Giant','Sun Deity','Moon Spirit','Cerberus Guard','Medusa Eye','Hydra Strike','Valkyrie Wings','Oracle Vision','Neptune Storm','Zeus Bolt','Odin Rune','Fenrir Claw','Poseidon Tide']
};

// ─── SYMBOL LIBRARY ────────────────────────────────
const BORDERS = {
  stars: ['✦','NAME','✦'],
  fire: ['🔥══','NAME','══🔥'],
  crown: ['👑══','NAME','══👑'],
  dragon: ['〚','NAME','〛'],
  elite: ['꧁༒☬','NAME','☬༒꧂'],
  wing: ['》','NAME','《'],
  double: ['⊱','NAME','⊰'],
  arrow: ['↠','NAME','↞'],
  mythical: ['⟦','NAME','⟧'],
};

const EMOJI_LAYERS = {
  game:['🎮','🕹️'], fire:['🔥','💥'], royal:['👑','💎'],
  love:['❤️','💕'], star:['⭐','✨'], sword:['⚔️','🛡️'],
  skull:['💀','☠️'], angel:['😇','🕊️'], moon:['🌙','🌟'], dragon:['🐉','🔮']
};

// ─── BIO DATASETS ──────────────────────────────────
const BIO_DATA = {
  attitude: [
    'I am not rude, I just say what others are afraid to.',
    'Don\'t mistake my silence for weakness.',
    'I am my own competition.',
    'My attitude is my identity.',
    'My vibe speaks louder than my words.',
    'Born to rule, trained to win.',
    'Not everyone can handle me.',
    'I don\'t have an attitude — I have standards.',
    'I play my own game.',
    'Confidence level: selfie with no filter.',
    'I am the storm that no one saw coming.',
    'I don\'t explain myself to anyone.',
    'Mess with me? Make it your last mistake.',
    'Classy with a hint of savage.',
    'My success is my best reply.',
    'I am not perfect, but I am original.',
    'Talk less, achieve more.',
    'I came alone and I\'ll leave legend.',
    'Either I win or I learn.',
    'Not your type, not your problem.'
  ],
  love: [
    'You are my password to happiness.',
    'Every heartbeat has your name.',
    'You = Home.',
    'My heart found its address in you.',
    'Still falling for you every day.',
    'In a world full of people, I chose you.',
    'You are my reason to smile.',
    'Love is not a feeling — it\'s you.',
    'Forever is just the beginning.',
    'You complete my story.',
    'My heart = yours.',
    'You are my calm in every storm.',
    'Wrote a love story, and it stars you.',
    'Every moment is better with you.',
    'You are my favorite distraction.',
    'Love is what happens when I see you.',
    'I loved you before I knew your name.',
    'You are the chapter I keep rereading.',
    'With you, I am home.',
    'You are my favorite hello and hardest goodbye.'
  ],
  sad: [
    'Smiling outside, breaking inside.',
    'Some scars are invisible but still hurt.',
    'I am okay... just not today.',
    'Even sunsets cry sometimes.',
    'My story got sad where you left.',
    'Healing is not a straight line.',
    'Some goodbyes were never said.',
    'I gave too much to someone who gave nothing.',
    'Empty rooms are the loudest.',
    'Not everyone gets a happy ending.',
    'I keep your memory like a wound.',
    'Lost someone I never thought I\'d lose.',
    'My heart forgot to let go.',
    'Some nights are just too long.',
    'I miss a version of myself I used to be.',
    'Pain is the price of love.',
    'Drowning in thoughts no one knows about.',
    'I exist but I don\'t always feel alive.',
    'My smile is borrowed.',
    'Still recovering from you.'
  ],
  pro: [
    '🎯 Ranked player | No excuses | Only results',
    'Train hard. Aim harder. Win harder.',
    'Pro gamer in progress. Results loading...',
    'No kill limit. No mercy. Full focus.',
    'Every match is a lesson. Every win is earned.',
    'Zero warmup. Always tournament-ready.',
    'I play to destroy ranks, not to play safe.',
    '1 vs 4 is just warming up.',
    'Solo carry. Zero teammates needed.',
    'Precision over power. Always.',
    'My crosshair is smarter than your strategy.',
    'Ranked to the top. Stayed there.',
    'I don\'t lose — I learn and come back harder.',
    'Professional mindset. Amateur opponents.',
    'The grind never stops.',
    '10000+ hours in. Still leveling up.',
    'Strategy first. Gunfight second.',
    'Cold hands. Hot headshots.',
    'I live inside the game.',
    'Fear me in custom lobbies.'
  ],
  girls: [
    'Pretty and dangerous. 💅',
    'She is a storm with the face of sunshine.',
    'Queens don\'t compete with everyone.',
    'Soft heart. Iron will.',
    'Flowers can be fierce too.',
    'I bloom where no one waters me.',
    'I am the girl your mother warned you about.',
    'My vibe is glitter with a knife.',
    'Not fragile — just sparkling.',
    'I don\'t follow trends, I set them.',
    'Wildflower energy. Diamond standards.',
    'She\'s magic and she knows it.',
    'A girl with goals and no patience for drama.',
    'Living on my own terms.',
    'Pretty face. Bigger dreams.',
    'She turned her wounds into wings.',
    'Gentle soul. Ruthless ambition.',
    'Zero princess energy. All warrior.',
    'Bad girl with good intentions.',
    'She walked into the fire and smiled.'
  ],
  boys: [
    'Silent but deadly on and off the battlefield.',
    'Born to win. Raised to never quit.',
    'Real G\'s move in silence.',
    'I'm the villain in my own story and I love it.',
    'Street smart. Battle hardened.',
    'The legend has logged in.',
    'No hype. Just results.',
    'Real ones respect the grind.',
    'I came, I saw, I carried the team.',
    'Earning respect one kill at a time.',
    'Alpha by nature. Pro by choice.',
    'Hustling since day one.',
    'I don\'t follow paths — I create them.',
    'God is my cheat code.',
    'Hard work over talent every time.',
    'Pressure makes diamonds. I\'m one.',
    'Cold world. Warm heart. Sharp mind.',
    'I don\'t chase success. I build it.',
    'Warrior soul inside a normal face.',
    'Underestimate me. That\'ll be fun.'
  ],
  motivation: [
    '⚡ Fall seven times. Rise eight.',
    'Your only limit is your mind.',
    'Chase dreams, not people.',
    'Grind now. Shine forever.',
    'Hard days build strong souls.',
    'Be the energy you want to attract.',
    'Never stop fighting for your dreams.',
    'Progress over perfection every single day.',
    'Pain is temporary. Glory is forever.',
    'Turn your wounds into wisdom.',
    'Wake up. Work hard. Stay humble.',
    'Your future is built by today\'s choices.',
    'Be stubborn about your goals.',
    'Don\'t wait for opportunity — create it.',
    'Success is rented, and rent is due daily.',
    'Keep going. The best is ahead.',
    'Make yourself proud.',
    'One step at a time still gets you there.',
    'It always seems impossible until it\'s done.',
    'Level up every single day.'
  ],
  funny: [
    'Professional napper with a gaming addiction.',
    'WiFi is my life support.',
    'I came online to see who\'s online.',
    'Too lazy to write a bio. Bye.',
    'My skill is blaming lag.',
    'Studies: optional. Gaming: mandatory.',
    'Professionally doing nothing.',
    'I am 100% that problem.',
    'Busy pretending to be a functioning human.',
    'Low battery. Will respond tomorrow.',
    'Running on snacks and zero sleep.',
    'I\'ve made peace with my game bugs.',
    'Certified overthinker since birth.',
    'Relationship status: In a committed relationship with my PC.',
    'My talent: finding WiFi anywhere.',
    'I eat, sleep, respawn.',
    '404: Social skills not found.',
    'My bio is under maintenance like my life.',
    'Currently leveling up from bed.',
    'Sarcasm loaded. Safety off.'
  ],
  royal: [
    '👑 Royalty is not inherited. It\'s earned.',
    'I was born to stand out.',
    'The throne was always mine.',
    'Act like royalty until you become it.',
    'Crown heavy? I was built for it.',
    'I don\'t seek attention — I attract it.',
    'Born royal. Living legendary.',
    'My standards are higher than your ego.',
    'Not everyone can sit at my table.',
    'I move in silence — that\'s the elite way.',
    'Royal blood runs deep.',
    'Power moves, not power plays.',
    'The finest version of rare.',
    'Respect the crown or don\'t speak.',
    'Gold standard. Always.',
    'I am what legends look like.',
    'Where I walk, history follows.',
    'Dynasty mode: activated.',
    'Soft voice. Loud presence.',
    'I am the story everyone wants to tell.'
  ],
  hacker: [
    '💻 I speak fluent binary.',
    'Not hacking life — just optimizing it.',
    'The system fears the coder.',
    'I don\'t break rules — I rewrite them.',
    'Access granted to a different reality.',
    '01101000 01100101 01101100 01101100 01101111',
    'Firewalls can\'t stop what\'s inevitable.',
    'I see the matrix. Do you?',
    'Error 404: Limits not found.',
    'Life is just code waiting to be debugged.',
    'Kernel mode activated.',
    'I exploit systems, not people.',
    'Dark screen. Bright mind.',
    'Behind every great hack is a greater mind.',
    'I am the bug in your perfect system.',
    'Tech god in training.',
    'The darknet knows my name.',
    'I run on cold coffee and hot code.',
    'Anonymous but unforgettable.',
    'System override: initiate.'
  ],
  itc: [
    '🌙 Quiet nights and loud thoughts.',
    'I am still learning to be okay.',
    'Somewhere between lost and found.',
    'My vibe is a midnight playlist.',
    'Not all storms announce themselves.',
    'Soft outside. Hurricane inside.',
    'I carry worlds inside me.',
    'The moon knows my deepest secrets.',
    'Fading slowly but shining still.',
    'A chapter still being written.',
    'I am the calm after my own chaos.',
    'Living in metaphors and low lighting.',
    'Feelings too deep for captions.',
    'I exist in between moments.',
    'Stardust in a human body.',
    'Everything I feel has a color.',
    'I collect moments, not things.',
    'Twilight soul in a midday world.',
    'Speaking silence fluently.',
    'Some stories don\'t need an ending.'
  ]
};

// ─── CREATOR CONTENT TEMPLATES ─────────────────────
const CREATOR_TEMPLATES = {
  youtube: {
    gaming: {
      titles: [
        'I Played {hint} and This Happened...',
        '{hint} | BEST Gameplay of 2024 🔥',
        'INSANE {hint} – You Won\'t Believe This!',
        'Watch Me Dominate {hint} in Under 10 Minutes',
        '{hint} – The Ultimate Guide (No Clickbait)',
      ],
      desc_template: `🎮 Welcome to another epic gaming video! In this video, I showcase my {hint} gameplay with full strategy breakdown.\n\n📌 TIMESTAMPS:\n0:00 – Intro\n0:30 – Game Setup\n2:00 – Main Gameplay\n8:00 – Key Highlights\n10:00 – Tips & Tricks\n12:00 – Outro\n\n💥 Don't forget to LIKE, SUBSCRIBE & hit the 🔔 BELL for daily gaming content!\n\n🔗 FOLLOW ME:\n• Instagram: @GameAuraByRaj\n• WhatsApp Channel: Link in bio\n\n🎯 TAGS: gaming, gameplay, freefire, pubg, bgmi, pro gaming, tips, tricks\n\n#gaming #gameplay #freefire #pubg #gamer #esports #viral #trending`,
    },
    vlog: {
      titles: [
        'A Day In My Life As A {hint} Gamer',
        'My Real {hint} Setup – Full Tour 2024',
        '{hint} Behind The Scenes | Real Story',
        'How I Became A {hint} Creator From Zero',
        'The Truth About Being A {hint} Content Creator',
      ],
      desc_template: `📹 Hey everyone! Today's vlog is all about {hint}. I take you behind the scenes of my creator journey.\n\n✅ What's in this video:\n• My daily routine\n• Content creation process\n• Struggles and wins\n• Tips for new creators\n\n❤️ If you enjoyed this video, please LIKE and SUBSCRIBE!\n\n📲 Find me on Instagram for daily updates.\n\n#vlog #gamingyoutuber #contentcreator #gaming #dayinmylife #vlogger`,
    },
  },
  instagram: {
    gaming: {
      captions: [
        '🎮 {hint} and I\'m not stopping anytime soon. Who\'s with me? 🔥 #gaming #freefire #pubg',
        '⚡ Just dropped this {hint} and the enemies are shaking 😤 | Like & Follow for more 🎯',
        '🕹️ {hint} energy only today. No cap, this was insane 💀 #gaming #viral #reel',
        '🏆 {hint} gameplay — this is what grinding looks like. Don\'t sleep on me 🔥',
        '💥 POV: You just witnessed the best {hint} of the day. Save for later 📌 #gaming #clutch',
      ],
    },
    vlog: {
      captions: [
        '📸 Behind every great content is a story nobody sees. This is mine. {hint} ✨',
        '🎬 Vlog drop: {hint} — real life, real moments. Tap for full video 💫',
        '✨ Just living the {hint} life and capturing every second of it 🌟 #contentcreator',
        '🌅 {hint} vibes today. Follow my journey and see what\'s next 🚀',
        '📱 Day in the life: {hint} edition. Save this post if you relate 💙',
      ],
    },
  },
  facebook: {
    gaming: {
      titles: ['🎮 {hint} – Epic Gameplay Highlight', '🔥 Must Watch: {hint} Moments', '⚡ {hint} – Full Game Breakdown'],
      captions: [
        '🎮 Hey gaming family! Dropping this insane {hint} clip for you all. Watch, like, and share with your gaming friends! 🔥 Comment your reaction below ⬇️',
        '💥 Just finished this {hint} session and had to share it with you guys! Like the page for daily gaming content 🎯',
        '🏆 {hint} gameplay that speaks for itself. Like & Follow for more! Tag a friend who needs to see this 👇',
      ],
    },
  },
};

const VIRAL_TEMPLATES = {
  gaming: [
    '"{hint}" – This Changed Everything',
    'Nobody Expected Me To Do This In {hint}...',
    'The {hint} Strategy That NOBODY Uses (But Should)',
    'I Tried The Hardest {hint} Challenge And...',
    '{hint} Gone WRONG 😱 (Not Clickbait)',
  ],
  vlog: [
    'What Happens When A Gamer Tries {hint}',
    'I Tried {hint} For 30 Days – Honest Results',
    '{hint} Changed My Life (Here\'s How)',
    'The Real Truth About {hint} Nobody Tells You',
    'From Zero To Pro: My {hint} Journey',
  ],
  default: [
    'SHOCKING {hint} Results You Won\'t Believe',
    'The Ultimate Guide To {hint} (2024)',
    'I Mastered {hint} In 7 Days – Here\'s How',
    'Why Everyone Is Talking About {hint}',
    '{hint} Tips That Actually Work',
  ],
};

const TRENDING_KEYWORDS = {
  gaming: ['Free Fire', 'PUBG Mobile', 'BGMI', 'COD Mobile', 'Garena', 'Ranked Match', 'Headshot', 'Battle Royale', 'Gaming Setup', 'Pro Player', 'Esports India', 'Gaming Tips 2024', 'Clutch Moment', 'Solo vs Squad', 'Kill Montage'],
  vlog: ['Day In Life', 'Creator Life', 'Content Creation', 'Behind Scenes', 'YouTube Growth', 'Instagram Reels', 'Viral Content', 'Real Story', 'Creator Tips', 'Subscriber 2024', 'Social Media Growth'],
  default: ['Viral', 'Trending 2024', 'Must Watch', 'Epic', 'Insane', 'Tutorial', 'Guide', 'Tips Tricks', 'How To', 'Best Of 2024'],
};

const HOOK_LINES = [
  'If you watch only one video today, let it be this one.',
  'Drop everything — this is absolutely INSANE.',
  'What you\'re about to see will change how you play.',
  'Nobody is doing this in 2024 — until now.',
  'Your friends won\'t believe you watched this.',
  'This is the most requested video on this channel.',
  'I waited months to share this with you.',
  'Don\'t scroll past — you\'ll regret it.',
  'This strategy breaks the entire meta.',
  'You\'ve been doing it wrong. Here\'s the fix.',
];

// ─── STATE ─────────────────────────────────────────
let currentPlatform = 'youtube';
let currentType = 'gaming';
let currentBioPlatform = 'freefire';
let currentBioCat = 'attitude';
let currentNameCat = 'all';
let allGeneratedNames = [];
let loadedNameCount = 0;
let recentNames = [];
let deferredPrompt = null;
let maintenanceMode = false;
let generationCount = parseInt(localStorage.getItem('gen_count') || '0');

// ─── INIT ───────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLiveStats();
  initCountdown();
  setFeaturedName();
  generateNames();
  renderBios();
  registerSW();
  initScrollFAB();
  initPWABanner();
  sanitizeInputs();
});

// ─── SERVICE WORKER ────────────────────────────────
function registerSW() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}

// ─── PWA ────────────────────────────────────────────
function initPWABanner() {
  window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
    const b = document.getElementById('pwa-banner');
    if (b) b.classList.remove('hidden');
  });
}
function installPWA() {
  if (deferredPrompt) {
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then(() => { deferredPrompt = null; });
  }
  dismissPWA();
}
function dismissPWA() {
  const b = document.getElementById('pwa-banner');
  if (b) b.classList.add('hidden');
}

// ─── LIVE STATS ─────────────────────────────────────
function initLiveStats() {
  const baseUsers = 1247 + Math.floor(Math.random() * 500);
  const baseOnline = 89 + Math.floor(Math.random() * 120);
  animateCount('live-users', baseUsers, 1500);
  animateCount('online-now', baseOnline, 1200);
  animateCount('daily-gen', generationCount + 8942, 2000);
  // Fluctuate every few seconds
  setInterval(() => {
    const el = document.getElementById('live-users');
    const on = document.getElementById('online-now');
    if (el) el.textContent = (parseInt(el.textContent.replace(',','')) + Math.floor(Math.random()*5-2)).toLocaleString();
    if (on) on.textContent = (parseInt(on.textContent.replace(',','')) + Math.floor(Math.random()*3-1)).toLocaleString();
  }, 3000);
}
function animateCount(id, target, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  let start = 0;
  const step = target / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= target) { el.textContent = target.toLocaleString(); clearInterval(timer); return; }
    el.textContent = Math.floor(start).toLocaleString();
  }, 16);
}

// ─── COUNTDOWN TIMERS ───────────────────────────────
function initCountdown() {
  updateTimers();
  setInterval(updateTimers, 1000);
}
function updateTimers() {
  const now = new Date();
  // Next update: next hour
  const nextHour = new Date(now);
  nextHour.setHours(nextHour.getHours() + 1, 0, 0, 0);
  const diff1 = Math.max(0, nextHour - now);
  document.getElementById('countdown-timer').textContent = formatTime(diff1);
  // Trending reset: midnight
  const midnight = new Date(now);
  midnight.setHours(24, 0, 0, 0);
  const diff2 = Math.max(0, midnight - now);
  document.getElementById('trending-reset').textContent = formatTime(diff2);
}
function formatTime(ms) {
  const s = Math.floor(ms/1000), m = Math.floor(s/60), h = Math.floor(m/60);
  if (h > 0) return `${pad(h)}:${pad(m%60)}:${pad(s%60)}`;
  return `${pad(m)}:${pad(s%60)}`;
}
function pad(n) { return n.toString().padStart(2,'0'); }

// ─── FEATURED NAME ──────────────────────────────────
const FEATURED_NAMES = [
  '꧁༒☬ Ꭰark Shadow ☬༒꧂','🔥 ᴇʟɪᴛᴇ ᴋɪɴɢ 🔥','⚡ 𝕿𝖍𝖚𝖓𝖉𝖊𝖗 𝕶𝖎𝖓𝖌 ⚡',
  '👑 𝓡𝓸𝔂𝓪𝓵 𝓑𝓵𝓪𝓭𝓮 👑','🌙 ɢʜᴏꜱᴛ ꜱᴛʀɪᴋᴇʀ 🌙','꧁✦ 𝒮𝒽𝒶𝒹ℴ𝓌 𝒲𝒾𝓉𝒸𝒽 ✦꧂',
  '🐉 𝔻𝕣𝕒𝕘𝕠𝕟 𝕊𝕠𝕦𝕝 🐉','⚔️ ᴢᴇʀᴏ ꜰᴇᴀʀ ⚔️','💀 𝓢𝓲𝓵𝓮𝓷𝓽 𝓚𝓲𝓵𝓵𝓮𝓻 💀','✦ 𝙰𝚕𝚙𝚑𝚊 𝙶𝚘𝚍 ✦'
];
function setFeaturedName() {
  const idx = new Date().getDate() % FEATURED_NAMES.length;
  const el = document.getElementById('featured-name');
  if (el) el.textContent = FEATURED_NAMES[idx];
}
function copyFeatured() {
  const el = document.getElementById('featured-name');
  if (el) copyText(el.textContent);
}
function luckyName() {
  const all = Object.values(NAME_DATA).flat();
  const name = all[Math.floor(Math.random()*all.length)];
  const style = Math.floor(Math.random()*UNICODE_FONTS.length);
  const styled = UNICODE_FONTS[style](name);
  const el = document.getElementById('featured-name');
  if (el) { el.textContent = styled; el.style.animation = 'none'; el.offsetHeight; el.style.animation = ''; }
  showToast('🎲 Lucky Name Generated!');
}

// ─── NAME GENERATOR ─────────────────────────────────
function getAllNamesForCat(cat) {
  if (cat === 'all') return Object.values(NAME_DATA).flat();
  return NAME_DATA[cat] || [];
}
function generateNames(random = false) {
  const cat = currentNameCat;
  const baseNames = getAllNamesForCat(cat);
  allGeneratedNames = [];
  const fontIndices = random ? [Math.floor(Math.random()*UNICODE_FONTS.length)] :
    Array.from({length:5}, (_,i) => i % UNICODE_FONTS.length);
  // Generate ~100 names
  const count = 100;
  for (let i = 0; i < count; i++) {
    const name = baseNames[i % baseNames.length];
    const fIdx = fontIndices[i % fontIndices.length];
    const styled = UNICODE_FONTS[fIdx](name);
    const nameCat = cat === 'all' ? Object.keys(NAME_DATA).find(k => NAME_DATA[k].includes(name)) || 'pro' : cat;
    allGeneratedNames.push({ text: styled, cat: nameCat, reactions: Math.floor(Math.random()*50), effect: '' });
  }
  loadedNameCount = 0;
  document.getElementById('names-grid').innerHTML = '';
  loadMoreNames();
  incrementGenerationCount();
}
function loadMoreNames() {
  const grid = document.getElementById('names-grid');
  const batch = 24;
  const slice = allGeneratedNames.slice(loadedNameCount, loadedNameCount + batch);
  slice.forEach(name => {
    const card = createNameCard(name);
    grid.appendChild(card);
  });
  loadedNameCount += batch;
  const btn = document.getElementById('load-more-btn');
  if (btn) btn.style.display = loadedNameCount >= allGeneratedNames.length ? 'none' : 'block';
}
function createNameCard(name) {
  const div = document.createElement('div');
  div.className = 'name-card' + (name.effect ? ` effect-${name.effect}` : '');
  div.innerHTML = `
    <div class="name-text">${escapeHtml(name.text)}</div>
    <div class="name-card-footer">
      <span class="name-cat">${name.cat}</span>
      <div class="name-actions">
        <button class="btn-react" onclick="reactName(this)" title="Like">🔥</button>
        <span class="react-count">${name.reactions}</span>
        <button class="btn-copy-name" onclick="copyNameCard(this)">📋 Copy</button>
      </div>
    </div>`;
  div.addEventListener('click', (e) => { if(!e.target.matches('button')) addRipple(div, e); });
  return div;
}
function filterNames(cat, btn) {
  currentNameCat = cat;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  generateNames();
}
function reactName(btn) {
  const span = btn.nextElementSibling;
  span.textContent = parseInt(span.textContent) + 1;
  btn.style.transform = 'scale(1.5)';
  setTimeout(() => btn.style.transform = '', 300);
}
function copyNameCard(btn) {
  const text = btn.closest('.name-card').querySelector('.name-text').textContent;
  copyText(text);
  addToRecent(text);
}
function addToRecent(text) {
  recentNames = [text, ...recentNames.filter(n=>n!==text)].slice(0,10);
  renderRecent();
}
function renderRecent() {
  const el = document.getElementById('recent-list');
  if (!el) return;
  el.innerHTML = recentNames.map(n =>
    `<span class="recent-chip" onclick="copyText('${escapeHtml(n).replace(/'/g,'&#39;')}')">${escapeHtml(n)}</span>`
  ).join('');
}

// ─── CUSTOMIZE PANEL ───────────────────────────────
function toggleCustomize() {
  const body = document.getElementById('cust-body');
  const chevron = document.getElementById('cust-chevron');
  if (body) {
    body.classList.toggle('hidden');
    if (chevron) chevron.classList.toggle('open');
  }
}
function previewCustom() {
  const name = sanitize(document.getElementById('custom-name-input')?.value || '');
  if (!name) { const p = document.getElementById('cust-preview'); if(p) p.textContent = 'Preview'; return; }
  const styled = applyAllStyles(name);
  const p = document.getElementById('cust-preview');
  if (p) p.textContent = styled;
  updateCompat();
}
function applyAllStyles(name) {
  const fontIdx = parseInt(document.getElementById('font-style')?.value || 0);
  let result = UNICODE_FONTS[fontIdx](name);
  const front = document.getElementById('front-sym')?.value || '';
  const back = document.getElementById('back-sym')?.value || '';
  const border = document.getElementById('border-frame')?.value || '';
  const emoji = document.getElementById('emoji-layer')?.value || '';
  const emojis = emoji ? EMOJI_LAYERS[emoji] || [] : [];
  const borders = border ? BORDERS[border] : null;
  if (borders) {
    result = borders[0] + result + borders[2];
  } else {
    result = front + result + back;
  }
  if (emojis.length) result = emojis[0] + result + (emojis[1]||'');
  return result;
}
function applyCustomName() {
  const name = sanitize(document.getElementById('custom-name-input')?.value || '');
  if (!name) { showToast('⚠️ Please enter a name first'); return; }
  const styled = applyAllStyles(name);
  const grid = document.getElementById('names-grid');
  if (grid) {
    const effect = document.getElementById('text-effect')?.value || '';
    const card = createNameCard({ text: styled, cat: 'custom', reactions: 0, effect });
    grid.prepend(card);
  }
  copyText(styled);
}
function multiStackSymbols() {
  const name = sanitize(document.getElementById('custom-name-input')?.value || '');
  if (!name) { showToast('⚠️ Enter a name first'); return; }
  const stacked = `꧁༒☬ ${UNICODE_FONTS[7](name)} ☬༒꧂`;
  const p = document.getElementById('cust-preview');
  if (p) p.textContent = stacked;
  copyText(stacked);
  showToast('⊞ Multi-stacked style copied!');
}
function updateCompat() {
  const border = document.getElementById('border-frame')?.value || '';
  const emoji = document.getElementById('emoji-layer')?.value || '';
  const fontIdx = parseInt(document.getElementById('font-style')?.value || 0);
  let compat = 100;
  if (fontIdx >= 6) compat -= 10;
  if (emoji) compat -= 5;
  if (border === 'elite') compat -= 5;
  const fill = document.getElementById('compat-fill');
  const text = document.getElementById('compat-text');
  if (fill) fill.style.width = compat + '%';
  if (text) text.textContent = compat >= 90 ? '✅ Excellent' : compat >= 75 ? '👍 Good' : '⚠️ Partial';
}

// ─── BIO GENERATOR ──────────────────────────────────
function selectBioPlatform(plat, btn) {
  currentBioPlatform = plat;
  document.querySelectorAll('.bpt').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderBios();
}
function selectBioCat(cat, btn) {
  currentBioCat = cat;
  document.querySelectorAll('.bct').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderBios();
}
function renderBios() {
  const grid = document.getElementById('bio-grid');
  if (!grid) return;
  const bios = BIO_DATA[currentBioCat] || [];
  const platLabel = { freefire:'Free Fire (1 line)', pubg:'PUBG (1 line)', instagram:'Instagram (2 lines)', whatsapp:'WhatsApp (1 line)', facebook:'Facebook (2 lines)' }[currentBioPlatform] || currentBioPlatform;
  grid.innerHTML = bios.map((bio, i) => `
    <div class="bio-card" style="animation-delay:${i*0.03}s">
      <div class="bio-text">${escapeHtml(bio)}</div>
      <div class="bio-footer">
        <span class="bio-platform-tag">${platLabel}</span>
        <button class="btn-copy-bio" onclick="copyText('${escapeHtml(bio).replace(/'/g,'&#39;')}')">📋 Copy</button>
      </div>
    </div>`).join('');
}

// ─── CREATOR STUDIO ─────────────────────────────────
function selectPlatform(pl, btn) {
  currentPlatform = pl;
  document.querySelectorAll('.plat-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}
function selectType(type, btn) {
  currentType = type;
  document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
}
function setHint(el) {
  const ta = document.getElementById('content-hint');
  if (ta) ta.value = el.textContent;
}
function generateCreatorContent() {
  const hint = sanitize(document.getElementById('content-hint')?.value?.trim() || '');
  const hintLabel = hint || (currentType === 'gaming' ? 'Free Fire Gameplay' : 'Content Video');
  const emojiMode = document.getElementById('tog-emoji')?.checked;
  const shortTitle = document.getElementById('tog-short')?.checked;
  const seoMode = document.getElementById('tog-seo')?.checked;
  const engagement = document.getElementById('tog-engage')?.checked;
  const cta = document.getElementById('tog-cta')?.checked;
  const container = document.getElementById('creator-output');
  const outputEl = document.getElementById('output-content');
  if (!container || !outputEl) return;
  outputEl.innerHTML = '<div style="text-align:center;padding:32px;color:var(--primary)">⚡ Generating AI content...</div>';
  container.classList.remove('hidden');
  container.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  setTimeout(() => {
    const output = buildCreatorOutput(hintLabel, emojiMode, shortTitle, seoMode, engagement, cta);
    outputEl.innerHTML = output;
    buildAdvancedFeatures(hintLabel);
    incrementGenerationCount();
    showToast('✅ Content Generated!');
  }, 800);
}
function buildCreatorOutput(hint, emojiMode, shortTitle, seoMode, engagement, cta) {
  const type = currentType === 'vlog' ? 'vlog' : 'gaming';
  let blocks = '';
  if (currentPlatform === 'youtube') {
    const titlePool = CREATOR_TEMPLATES.youtube[type]?.titles || CREATOR_TEMPLATES.youtube.gaming.titles;
    const title = pickRandom(titlePool).replace('{hint}', hint);
    const shortT = shortTitle ? title.split('|')[0].split('–')[0].trim() : title;
    const desc = (CREATOR_TEMPLATES.youtube[type]?.desc_template || CREATOR_TEMPLATES.youtube.gaming.desc_template).replace(/\{hint\}/g, hint);
    const hashtags = generateHashtags(hint, 'youtube');
    const tags = generateTags(hint);
    const engageLine = engagement ? '\n\n🔥 DROP A COMMENT: What would you do in this situation? Let me know below!' : '';
    const ctaLine = cta ? '\n\n📣 SUBSCRIBE NOW → Hit the bell to never miss an upload!' : '';
    blocks += makeBlock('SEO Title', (emojiMode?'🎮 ':'')+shortT);
    blocks += makeBlock('Full Description', desc + engageLine + ctaLine);
    blocks += makeBlock('Hashtags', hashtags);
    blocks += makeBlock('Tags', tags);
    if (seoMode) blocks += makeBlock('Long SEO Description', buildLongSEO(hint));
  } else if (currentPlatform === 'instagram') {
    const captionPool = CREATOR_TEMPLATES.instagram[type]?.captions || CREATOR_TEMPLATES.instagram.gaming.captions;
    const caption = pickRandom(captionPool).replace(/\{hint\}/g, hint);
    const hook = pickRandom(HOOK_LINES);
    const hashtags = generateHashtags(hint, 'instagram');
    const engageLine = engagement ? '\n\n💬 Tag a friend who needs to see this! ⬇️' : '';
    const ctaLine = cta ? '\n\n📲 Follow @GameAuraByRaj for daily gaming content!' : '';
    blocks += makeBlock('Hook Line', hook);
    blocks += makeBlock('Caption', (emojiMode?'':'') + caption + engageLine + ctaLine);
    blocks += makeBlock('Hashtags', hashtags);
  } else if (currentPlatform === 'facebook') {
    const fbType = currentType === 'vlog' ? 'gaming' : 'gaming';
    const titlePool = CREATOR_TEMPLATES.facebook[fbType]?.titles || ['🎮 '+hint+' Gaming Highlight'];
    const captionPool = CREATOR_TEMPLATES.facebook[fbType]?.captions || ['Check out this amazing '+hint+' gameplay!'];
    const fbTitle = pickRandom(titlePool).replace('{hint}', hint);
    const fbCaption = pickRandom(captionPool).replace(/\{hint\}/g, hint);
    const hashtags = generateHashtags(hint, 'facebook');
    const ctaLine = cta ? '\n\n👍 Like our page for more epic gaming content!' : '';
    blocks += makeBlock('Title', fbTitle);
    blocks += makeBlock('Caption', fbCaption + ctaLine);
    blocks += makeBlock('Hashtags', hashtags);
  }
  return blocks;
}
function makeBlock(title, content) {
  return `<div class="output-block">
    <div class="output-block-title">${title}</div>
    <div class="output-block-content">${escapeHtml(content)}</div>
    <div class="output-block-footer"><button class="btn-copy-block" onclick="copyText('${escapeHtml(content).replace(/'/g,'&#39;').replace(/\n/g,'\\n')}')">📋 Copy</button></div>
  </div>`;
}
function buildLongSEO(hint) {
  return `${hint} | Complete Guide & Gameplay | Game Aura by Raj\n\nAre you looking to master ${hint}? In this comprehensive video, we break down everything you need to know — from beginner strategies to advanced pro techniques used by top-ranked players in India and around the world.\n\nWhether you're a casual player or an aspiring esports professional, this content will help you:\n✅ Understand core mechanics\n✅ Improve your rank\n✅ Learn pro strategies\n✅ Avoid common mistakes\n\nThis is the most complete ${hint} guide available on YouTube. Bookmark this video and share it with your friends!\n\n© Game Aura by Raj – All content is original. Subscribe for weekly updates.`;
}
function generateHashtags(hint, platform) {
  const base = ['#gaming', '#gamer', '#freefire', '#pubg', '#bgmi', '#esports', '#viral', '#trending'];
  const hintTag = '#' + hint.toLowerCase().replace(/\s+/g,'').replace(/[^a-z0-9]/g,'');
  if (platform === 'youtube') return [...base, hintTag, '#youtube', '#youtuber', '#subscribe', '#gameplay', '#gamingIndia', '#fyp', '#pro', '#tips'].join(' ');
  if (platform === 'instagram') return [...base, hintTag, '#instagramgaming', '#reels', '#reelsinstagram', '#instadaily', '#gamingcommunity', '#explore', '#instagood', '#contentcreator'].join(' ');
  return [...base, hintTag, '#facebook', '#facebookgaming', '#gamingcommunity'].join(' ');
}
function generateTags(hint) {
  const tags = [hint, hint+' gameplay', hint+' tips', hint+' 2024', 'free fire', 'pubg mobile', 'bgmi', 'gaming india', 'pro gaming', 'esports', 'gaming tips', 'gaming tricks', 'mobile gaming', 'best gameplay', 'how to play'];
  return tags.join(', ');
}
function buildAdvancedFeatures(hint) {
  const type = currentType === 'vlog' ? 'vlog' : 'gaming';
  const viralPool = VIRAL_TEMPLATES[type] || VIRAL_TEMPLATES.default;
  document.getElementById('viral-content').innerHTML = viralPool.slice(0,3).map(t => `<div style="margin-bottom:6px">• ${escapeHtml(t.replace('{hint}', hint))}</div>`).join('');
  const keywords = TRENDING_KEYWORDS[type] || TRENDING_KEYWORDS.default;
  document.getElementById('keywords-content').innerHTML = keywords.slice(0,8).map(k => `<span style="display:inline-block;background:var(--surface2);padding:3px 10px;border-radius:12px;font-size:12px;margin:3px;color:var(--primary)">${escapeHtml(k)}</span>`).join('');
  document.getElementById('hooks-content').innerHTML = HOOK_LINES.slice(0,3).map(h => `<div style="margin-bottom:6px;font-style:italic">"${escapeHtml(h)}"</div>`).join('');
  document.getElementById('density-content').innerHTML = `<div style="font-size:13px">
    <div style="margin-bottom:6px">✅ Recommended: <strong>15–25 hashtags</strong></div>
    <div style="margin-bottom:6px">📈 High engagement zone: <strong>20 hashtags</strong></div>
    <div>🏆 Mix: 5 broad + 10 niche + 5 trending</div>
  </div>`;
}
function copyAllContent() {
  const blocks = document.querySelectorAll('.output-block-content');
  const all = Array.from(blocks).map(b => b.textContent).join('\n\n---\n\n');
  copyText(all);
  showToast('📋 All content copied!');
}

// ─── MAINTENANCE MODE ───────────────────────────────
function toggleMaintenance(on) {
  maintenanceMode = on;
  const overlay = document.getElementById('maintenance-overlay');
  if (!overlay) return;
  if (on) { overlay.classList.remove('hidden'); startMaintenanceTimer(7200); }
  else overlay.classList.add('hidden');
}
function startMaintenanceTimer(seconds) {
  let remaining = seconds;
  const el = document.getElementById('maintenance-timer');
  const t = setInterval(() => {
    if (remaining <= 0) { clearInterval(t); return; }
    remaining--;
    const h = Math.floor(remaining/3600), m = Math.floor((remaining%3600)/60), s = remaining%60;
    if (el) el.textContent = `${pad(h)}:${pad(m)}:${pad(s)}`;
  }, 1000);
}
function notifyMe() {
  showToast('🔔 You\'ll be notified when we\'re back!');
}

// ─── UTILITIES ──────────────────────────────────────
function copyText(text) {
  const clean = text.replace(/\\n/g, '\n');
  if (navigator.clipboard) {
    navigator.clipboard.writeText(clean).then(() => showToast('✅ Copied!')).catch(() => fallbackCopy(clean));
  } else fallbackCopy(clean);
}
function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
  document.body.appendChild(ta); ta.select();
  document.execCommand('copy'); document.body.removeChild(ta);
  showToast('✅ Copied!');
}
function showToast(msg, duration = 2500) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg; toast.classList.remove('hidden');
  toast.style.opacity = '1';
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { toast.style.opacity = '0'; setTimeout(() => toast.classList.add('hidden'), 300); }, duration);
}
function escapeHtml(str) {
  return String(str).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}
function sanitize(str) {
  return String(str).replace(/<[^>]*>/g,'').replace(/[<>]/g,'').slice(0, 200);
}
function sanitizeInputs() {
  document.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', function() {
      this.value = this.value.replace(/<script/gi,'').replace(/javascript:/gi,'');
    });
  });
}
function pickRandom(arr) { return arr[Math.floor(Math.random()*arr.length)]; }
function addRipple(el, e) {
  const rect = el.getBoundingClientRect();
  const r = document.createElement('span');
  r.className = 'ripple';
  const size = Math.max(rect.width, rect.height);
  r.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX-rect.left-size/2}px;top:${e.clientY-rect.top-size/2}px`;
  el.appendChild(r);
  setTimeout(() => r.remove(), 700);
}
function incrementGenerationCount() {
  generationCount++;
  localStorage.setItem('gen_count', generationCount);
  const el = document.getElementById('daily-gen');
  if (el) el.textContent = (parseInt(el.textContent.replace(/,/g,'')) + 1).toLocaleString();
}
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function initScrollFAB() {
  const fab = document.getElementById('fab');
  window.addEventListener('scroll', () => {
    if (fab) { if (window.scrollY > 300) fab.classList.remove('hidden'); else fab.classList.add('hidden'); }
    const header = document.getElementById('header');
    if (header) header.style.boxShadow = window.scrollY > 10 ? '0 2px 20px rgba(123,92,255,0.15)' : '';
  }, { passive: true });
}
function toggleMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.toggle('hidden');
}
function closeMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) menu.classList.add('hidden');
}
