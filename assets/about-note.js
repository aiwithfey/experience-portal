/* About note: a small heart button that opens a card Fey wrote about the experience.
   One file for every door. A page adds one line:
     <script src="../assets/about-note.js" data-door="cry-me-a-river" defer></script>
   The heart and the card live in a shadow root, so the page's styles never reach them
   and taps inside the card never reach the page (no tear falls, no glass breaks).
   Text is Fey's About from "12 Doors into the New Year", word for word.
   [[double brackets]] mark the lines that get a marker highlight. */
(() => {
  'use strict';

  /* ---- stamp drawings: one small mark per door, drawn in the stamp's light ink ---- */
  const G = {
    tear: '<path d="M11 3S3.5 12.5 3.5 18a7.5 7.5 0 0 0 15 0C18.5 12.5 11 3 11 3Z" fill="var(--i)"/><path d="M7.4 18.4a3.6 3.6 0 0 0 3.2 3.4" fill="none" stroke="var(--s)" stroke-width="1.4" stroke-linecap="round"/>',
    balloon: '<ellipse cx="11" cy="11" rx="6.6" ry="7.8" fill="var(--i)"/><path d="M9.8 18.6h2.4l-1.2 1.6Z" fill="var(--i)"/><path d="M11 20.2c-1.6 1.6 1.4 2.6-.2 4.6" fill="none" stroke="var(--i)" stroke-width="1.1" stroke-linecap="round"/><path d="M8 7.6a4 4 0 0 1 2.4-2" fill="none" stroke="var(--s)" stroke-width="1.3" stroke-linecap="round"/>',
    moon: '<circle cx="11" cy="9" r="5.2" fill="var(--i)"/><path d="M3 17.5c2.7-1.6 5.3-1.6 8 0s5.3 1.6 8 0M5 22c2-1.1 4-1.1 6 0s4 1.1 6 0" fill="none" stroke="var(--i)" stroke-width="1.4" stroke-linecap="round"/>',
    glass: '<rect x="3.5" y="4" width="15" height="19" rx=".6" fill="none" stroke="var(--i)" stroke-width="1.4"/><path d="M11 13.5 7 4.6M11 13.5l7.4-3.2M11 13.5l-7.4 4.2M11 13.5l3.6 9.4M11 13.5 9.6 23" fill="none" stroke="var(--i)" stroke-width="1.1" stroke-linecap="round"/>',
    cupcake: '<path d="M5 15h12l-1.8 8H6.8Z" fill="var(--i)"/><path d="M4 15.4c-.6-3.6 2.4-5.6 4.4-4.8.6-2.4 4.6-2.4 5.2 0 2-.8 5 1.2 4.4 4.8Z" fill="var(--i)" opacity=".75"/><path d="M11 9.6V6.4" stroke="var(--i)" stroke-width="1.3" stroke-linecap="round"/><path d="M11 2.6c1.2 1.4 1.2 2.6 0 3.4-1.2-.8-1.2-2 0-3.4Z" fill="var(--i)"/>',
    ripple: '<circle cx="11" cy="14" r="2" fill="var(--i)"/><circle cx="11" cy="14" r="5.2" fill="none" stroke="var(--i)" stroke-width="1.3"/><circle cx="11" cy="14" r="8.6" fill="none" stroke="var(--i)" stroke-width="1.1" opacity=".6"/>',
    house: '<path d="M3.5 13 11 6l7.5 7" fill="none" stroke="var(--i)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.6 12v10h10.8V12" fill="none" stroke="var(--i)" stroke-width="1.4" stroke-linejoin="round"/><rect x="9.4" y="16" width="3.2" height="6" fill="var(--i)"/>',
    palm: '<path d="M11.6 24c.4-4.6.2-8.8-1-12.6" fill="none" stroke="var(--i)" stroke-width="1.5" stroke-linecap="round"/><path d="M10.6 11.4C8.8 7.6 5.6 6.6 2.6 8c3 .2 5.4 1.4 8 3.4ZM10.6 11.4c1-4 4.2-6 7.8-5.2-3 .8-5.4 2.6-7.8 5.2ZM10.6 11.4c3.4-1.6 6.6-.6 8.2 2.6-2.6-1.6-5.2-2.2-8.2-2.6ZM10.6 11.4C7.2 10.6 4.4 12 3.4 15.4c2-2.2 4.4-3.4 7.2-4Z" fill="var(--i)"/>',
    shell: '<path d="M11 22.5 3.6 11.8C5 6.6 8 4.4 11 4.4s6 2.2 7.4 7.4Z" fill="var(--i)"/><path d="M11 21.6V5.6M11 21.6 7.4 6.6M11 21.6l3.6-15M11 21.6 4.8 9.6M11 21.6l6.2-12" fill="none" stroke="var(--s)" stroke-width=".9" stroke-linecap="round"/><path d="M8.4 22.8h5.2" stroke="var(--i)" stroke-width="1.6" stroke-linecap="round"/>',
    card: '<rect x="5" y="4" width="12" height="19" rx="1.6" fill="none" stroke="var(--i)" stroke-width="1.4"/><path d="M11 9.2c.5 2.2 1.1 2.8 3.2 3.3-2.1.5-2.7 1.1-3.2 3.3-.5-2.2-1.1-2.8-3.2-3.3 2.1-.5 2.7-1.1 3.2-3.3Z" fill="var(--i)"/>',
    mandala: '<g fill="none" stroke="var(--i)" stroke-width="1.1"><circle cx="11" cy="14" r="2.2"/><ellipse cx="11" cy="9.2" rx="2" ry="3"/><ellipse cx="11" cy="18.8" rx="2" ry="3"/><ellipse cx="6.2" cy="14" rx="3" ry="2"/><ellipse cx="15.8" cy="14" rx="3" ry="2"/><circle cx="11" cy="14" r="8.4" opacity=".6"/></g>',
    balls: '<circle cx="6.6" cy="19" r="3.4" fill="var(--i)"/><circle cx="15.4" cy="19" r="3.4" fill="var(--i)" opacity=".7"/><circle cx="11" cy="8.6" r="3.4" fill="var(--i)" opacity=".85"/>'
  };

  /* ---- the twelve doors ---- */
  const DOORS = {
    'thought-balloons': {
      n: 1, name: ['thought', 'balloons'], glyph: 'balloon', stamp: '#c46f7e', mark: 'rgba(240,150,165,.45)',
      tone: 'light', pos: { top: 'calc(env(safe-area-inset-top,0px) + 12px)', right: 'max(12px,env(safe-area-inset-right,0px))' },
      css: '#snd{right:50px !important;}',
      p: ['I had too many thoughts in my head, and I wanted to let some of them go. I had this image of [[a balloon that I untie, and it floats away.]] I wanted it to be a little game, where I physically have to do something to untie it. I described what I was feeling to Claude, and it got me so well. Once I created it, I realized [[I also wanted the moment after you release.]] So she stands up, glows, and acknowledges what we released. At the beginning her body is small and contracted. [[At the end, she stands tall.]]']
    },
    'still-water': {
      n: 2, name: ['still', 'water'], glyph: 'moon', stamp: '#1f4d5a', mark: 'rgba(120,190,205,.42)',
      tone: 'dark', hover: '#bfe3e6', pos: { top: 'calc(env(safe-area-inset-top,0px) + 12px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      css: '#soundToggle{right:56px !important;}',
      p: ['My thoughts were so loud in my head. It started as a vortex that keeps spinning, too noisy to tell any thought apart. Then waves, the wild up and down of my thoughts. Then rain, a thousand thoughts at a time. [[It felt like water. Liquid thoughts.]]',
        'I wanted to breathe. I wanted it to calm down so I could watch the water in peace. With Claude, I created this experience. I wanted to have a part in it, so you write your thoughts down and watch them go into the water. And I wanted it to be somatic. [[To still the water, I need to become still.]] So you touch the screen and don\'t let go until it calms down. If you let go, the water gets loud again.',
        'This has become a meditation for me. I see it going slower and slower. At the end the water is so calm it\'s reflective, and the moon appears. For me, that\'s the acknowledgement that we sat still, that we sat with it. Every time I do it, [[I feel calmer and clearer by the end.]]']
    },
    'break-the-glass': {
      n: 3, name: ['break the', 'glass'], glyph: 'glass', stamp: '#3a3f52', mark: 'rgba(160,175,215,.45)',
      tone: 'dark', hover: '#ffffff', pos: { top: 'calc(env(safe-area-inset-top,0px) + 14px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      p: ['I was sitting in a café when an annoying thought came up: "What\'s wrong with you?" [[I decided to break it with a hammer.]] I described that to Claude, and that\'s literally how this experience was created.',
        'It\'s so fun to break the glass. [[So satisfying.]] The actual break, the feeling that something is done. Something that isn\'t normally done, that shouldn\'t be done. It\'s breaking something, right? That feeling itself is so fun.',
        'And when it breaks, there\'s this moment of joy, amusement and surprise. You see the universe behind it, and the nothing, and it almost makes you laugh. Like, oh, right. I\'m just part of this universe, and [[this thought was just covering my view, like a glass ceiling.]]']
    },
    'birthday-card': {
      n: 4, name: ['birthday', 'table'], glyph: 'cupcake', stamp: '#e0566e', mark: 'rgba(255,200,90,.5)',
      tone: 'dark', hover: '#ffd75e', pos: { top: 'calc(env(safe-area-inset-top,0px) + 14px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      p: ['For my sister\'s birthday, I wanted to send her something, but [[not the boring, normal stuff.]] I wanted her to have fun when she opens it, a little something extra with her birthday wishes. So I created a table where each wish is a little surprise hidden there. You get the satisfaction of discovering it, of opening the unexpected surprise and the sweet effects: blowing out the candle on the cupcake, popping the balloon to reveal the card. I collected well wishes from my family and put them all in there.',
        'I had so much fun with it. I thought, wow, [[this is the new standard for how I send happy birthday wishes.]] So much more fun than texting a message. Then I thought, let\'s share this beautiful standard. How fun would it be if everybody could send something like this to their loved ones? They have the joy of reading your wishes, and now also [[the joy of opening them, like opening a present.]] That\'s why I made it into a builder. My hope is that people use it, have their own moments of joy, and create these little surprises for their loved ones.']
    },
    'the-ripple': {
      n: 5, name: ['the', 'ripple'], glyph: 'ripple', stamp: '#7a2a52', mark: 'rgba(225,160,190,.45)',
      tone: 'light', pos: { top: 'calc(env(safe-area-inset-top,0px) + 14px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      p: ['What The Ripple believes is also what I believe, because I founded the community. It\'s what I believe for the community, and what the community has come to believe: what I saw works, and what our goddesses came to agree with me on.',
        'So many people ask me about the community. Why I teach through playfulness and connection, why I teach AI differently, through mindset, and why I trust the community to create a ripple effect. [[It\'s hard to explain, so I wanted to show it.]] Not just in text, but in a way you can understand deeper, through the animation, the connection, the abstraction.',
        'I love the part about dancing, because I\'m a dancer. [[Sometimes you lead, sometimes you follow. We are dancing together with AI.]] I love the ripple effect in there: what happens once we learn to connect with AI on this level, and connect more with ourselves, and how it reaches others and creates ripples in our society. I\'ve seen all of this happen in AI Goddesses, in the stories our goddesses share with me.',
        'That\'s why there\'s a little pledge at the end. By the end, I want you to feel what you want to be with AI. Not "I want to build a website," but [["I want to be inspiring."]]']
    },
    'where-is-home': {
      n: 6, name: ['where is', 'home'], glyph: 'house', stamp: '#8a5a32', mark: 'rgba(232,184,120,.5)',
      tone: 'dark', hover: '#e8b878', pos: { top: 'calc(env(safe-area-inset-top,0px) + 14px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      p: ['This one has a fun story. It was my example for one of the AI Goddesses activities, where we created abstract scrolling websites with text animation, colors, and background animation that fit what we wanted to bring. I\'m a nomad, so I created mine about my feeling of home.',
        'That feeling came from my real experience when I started out. I left my home, I left everything. I had a suitcase, I was in a hotel room, and [[suddenly I realized I actually feel at home.]] I had never felt at home before. It brought me to these questions: what is home? What is it for me? Could it be something else for other people?',
        'This experience explores that feeling, what actually makes a home for us, and what happens when we challenge our assumptions about home. [[It\'s not an answer. It\'s my stream of thoughts.]] I hope it sparks these questions in you as you scroll: [[what is home for you?]] And what is something you thought you knew, that might actually be different for you?']
    },
    'under-the-palm': {
      n: 7, name: ['under the', 'palm'], glyph: 'palm', stamp: '#2f6f4e', mark: 'rgba(150,210,140,.45)',
      tone: 'dark', hover: '#fff3c4', pos: { bottom: 'calc(env(safe-area-inset-bottom,0px) + 66px)', right: '17px' },
      p: ['This is based on one of my favorite moments. I was on a beach on a tropical island, lying on the sand, looking up. I saw the sun through the palm trees, the wind moving them slowly, and the sun rays breaking through the leaves. [[I just felt at peace.]]',
        'It felt like a fascinating world to watch. How beautiful it must be for the tree, that everything is for it. The ground that holds it, the water that feeds it, the sun that warms and provides for it, the wind that moves its leaves like dancing. I lay there and stared at this beautiful scene for I don\'t know how long.',
        'I wanted to recreate that moment, so I described it to Claude just as it was. We worked on the leaves really looking like palm leaves, the movement being right, the sunlight breaking through the way it does. I thought I should add something to do. Then, talking it through with Claude, I realized that [[this is the point: to do nothing.]] To look at this beautiful scene, feel it, and have nothing expected of you, just like nothing was expected of me on that beach.',
        'I added a little Easter egg. If you look closely at the sun and interact with it, you might see it. [[A very natural action that asks nothing of you but being you.]]']
    },
    'waters-edge': {
      n: 8, name: ['water’s', 'edge'], glyph: 'shell', stamp: '#b9805a', mark: 'rgba(120,200,205,.42)',
      tone: 'dark', hover: '#fbf7ef', pos: { top: '18px', right: '64px' },
      p: ['I was talking to a friend about a forgiveness session she did. She had all these examples of how to forgive yourself and how to let go, all kinds of metaphors, and it sparked something in me. If you keep going into it, keep reviewing what wronged you and how you reacted, [[you\'re still in the loop.]] When I think of forgiveness, I think of [[something I pass through, and then it\'s gone:]] back into the ground, back into the water, back into the world, and no longer in my head. That\'s true forgiveness for me. Being in the moment of seeing beyond the story I told myself, and accepting the support of the world to ground me, to take what\'s no longer needed in me and put it back.',
        'For me, it showed up as writing on the sand, so ephemeral, so temporary. When the waves wash it away, my letters dissolve into nature, into natural shapes, back into the world, and they lose the meaning I put on them.',
        'Beaches are one of my favorite places, and the water\'s edge is exactly my favorite place. The in-between, where sand and water meet, where two worlds meet. I was very specific. I wanted it to look like real writing in the sand, word by word. I wanted the sand to be wet and then dry, the way it beautifully does in real life. I wanted the waves to come slowly every time, so we have time to work with it, release it, give it back, and accept losing its meaning before it washes away.',
        'I felt it needed a little moment of closure, a little connection with the world. So at the end there\'s a seashell: [[a gift from the water back to us for what we released.]] An acknowledgement of this moment.']
    },
    'card-for-care': {
      n: 9, name: ['card for', 'care'], glyph: 'card', stamp: '#5b2d8a', mark: 'rgba(250,210,90,.5)',
      tone: 'dark', hover: '#fde68a', pos: { top: 'calc(env(safe-area-inset-top,0px) + 14px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      p: ['Card for Care grew from an old mantra app I made for the AI Goddesses community. It was beautiful: a little something for yourself, a little quote, with a celestial goddess image. Then I realized I wanted the mantra to be something you\'re part of, like the rest of my art. [[More than something you watch.]]',
        'So I evolved it into something new that I call a self-help ritual. You get [[a tiny action you can do to take care of yourself, and a little mantra that goes with it.]] At first I created goddess images doing the suggested action. In this version, I played with abstract SVG animations, drawing with code, something abstract to represent each ritual, with a light movement, because everything is moving in us.',
        '[[This is where I come and pull a card when I need to give myself a moment.]]']
    },
    'word-mandala': {
      n: 10, name: ['word', 'mandala'], glyph: 'mandala', stamp: '#a03c6c', mark: 'rgba(232,190,110,.5)',
      tone: 'light', pos: { top: 'calc(env(safe-area-inset-top,0px) + 12px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      p: ['This one is a bit of a funny story. I just wanted to play with a mandala app myself. I really like the repetitive, symmetrical shapes and the soft drawing of mandalas. You can make any shape, and it\'s still symmetrical, beautiful, and somehow inspiring for me. [[I searched for a simple one I liked and couldn\'t find one, so I made it.]]',
        'I had a lot of fun playing with different versions, and then I realized I wanted to do more than drawing. I wanted the mandala to play with other kinds of materials, and the idea of words came up. But how do you put words in a mandala so it\'s beautiful and clear, not overwhelming? It took me a while to get it right: to keep the text readable within the repetition, while it still makes a beautiful pattern.',
        'You can put in your own words. So it\'s [[a mental and physical meditation:]] words to write or read, the physical creation of the mandala, and you end up with something beautiful. These repeated patterns are very meditative for me. And I love that you have [[a little memento when you finish.]]']
    },
    'room-to-play': {
      n: 11, name: ['room to', 'play'], glyph: 'balls', stamp: '#2c3468', mark: 'rgba(250,160,130,.45)',
      tone: 'light', pos: { top: 'calc(env(safe-area-inset-top,0px) + 12px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      css: '#restart{right:calc(max(6px,env(safe-area-inset-right,0px)) + 44px) !important;}',
      p: ['I had so many things I wanted to do: things I was excited about, and things I needed to do. All of them I could do right now, and most had no defined deadline, so it was all in my head. [[All the balls were in the air.]] I worked on many at the same time, and it was too much. I felt overwhelmed, stressed that I wasn\'t finishing anything and didn\'t know when I would. I felt like there was no room left in my mind. I kept all these ideas and tasks alive, and they came up as stressful thoughts.',
        'With some inspiration from organizing methods, and the metaphor of having too many balls in the air, I decided I wanted to [[put all my balls down and look at them.]] See what I actually want and can do today, what I actually need to do today, and put aside the rest. So I can enjoy doing my tasks, [[so I can enjoy playing in my day.]]',
        'I made it the way I felt it: trying to hold too many balls at once, then just letting them drop at first, trying to see and feel every stage of the way. When I\'m done, I have more clarity and much more room in my mind. I hope it sparks this clarity for you as well.']
    },
    'cry-me-a-river': {
      n: 12, name: ['cry me', 'a river'], glyph: 'tear', stamp: '#2a8790', mark: 'rgba(255,170,110,.5)',
      tone: 'dark', hover: '#ffb27a', pos: { top: 'calc(env(safe-area-inset-top,0px) + 16px)', right: 'max(14px,env(safe-area-inset-right,0px))' },
      css: '#soundBtn{top:calc(env(safe-area-inset-top,0px) + 13px) !important;right:calc(max(14px,env(safe-area-inset-right,0px)) + 38px) !important;}',
      p: ['Cry Me a River came to me as a fully ready experience in my mind, right after a day when I was just crying, tears streaming down my face non-stop for a while. [[I wasn\'t really sad. I just needed them to flow.]] I just needed to be in that state for a while. This happens to me every month or two, when water flows through me, and it releases a lot. That moment of gentleness, of letting myself cry without a reason, without stopping, without needing to be anything.',
        'The day after, this image came into my mind: a woman\'s face, and a stream of tears falling from her eyes into the river. I realized it\'s an invitation to cry. [[Just cry. You don\'t need a reason to.]] But maybe you need a place, and [[someone there with you.]]']
    }
  };

  const me = document.currentScript;
  const key = (me && me.dataset.door) || (location.pathname.split('/').filter(Boolean).slice(-1)[0] || '').replace(/\.html$/, '');
  const D = DOORS[key];
  if (!D || document.getElementById('fey-note')) return;

  const HEART = 'M12 22.6C10.6 18.6 3.7 14.2 3.7 9.2c0-2.7 1.9-4.6 4.3-4.6 1.8 0 3.2 1.1 4 2.7.8-1.6 2.2-2.7 4-2.7 2.4 0 4.3 1.9 4.3 4.6 0 5-6.9 9.4-8.3 13.4Z';
  const IG = 'https://www.instagram.com/aiwithfey';

  function mount() {
    /* the font: Fraunces, soft serif. @font-face must live in the document, not the shadow */
    if (!document.querySelector('link[data-fey-font]')) {
      const l = document.createElement('link');
      l.rel = 'stylesheet'; l.dataset.feyFont = '';
      l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@0,9..144,300..600,100;1,9..144,300..500,100&display=swap';
      document.head.appendChild(l);
    }
    if (D.css) { const st = document.createElement('style'); st.textContent = D.css; document.head.appendChild(st); }

    const host = document.createElement('div');
    host.id = 'fey-note';
    host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;pointer-events:none;';
    const root = host.attachShadow({ mode: 'open' });
    const pos = Object.entries(D.pos).map(([k, v]) => `${k}:${v};`).join('');
    const light = D.tone === 'light';

    root.innerHTML = `<style>
  :host{all:initial;}
  *{box-sizing:border-box;}
  /* the heart: a tear-shaped heart in a quiet glass circle */
  .heart{
    position:fixed;${pos}pointer-events:auto;
    width:34px;height:34px;padding:0;margin:0;border-radius:999px;display:grid;place-items:center;cursor:pointer;
    background:${light ? 'rgba(255,255,255,.42)' : 'rgba(8,24,30,.3)'};
    border:1px solid ${light ? 'rgba(40,30,55,.16)' : 'rgba(255,255,255,.22)'};
    -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
    color:${light ? 'rgba(40,30,55,.5)' : 'rgba(240,236,255,.62)'};
    opacity:0;animation:in 1.4s ease 1.2s forwards;
    transition:color .4s,border-color .4s;-webkit-tap-highlight-color:transparent;
  }
  @keyframes in{to{opacity:1;}}
  .heart svg{width:17px;height:17px;overflow:visible;fill:none;stroke:currentColor;stroke-width:1.5;stroke-linejoin:round;}
  .heart:hover,.heart:focus-visible,.heart[aria-expanded="true"]{color:${light ? D.stamp : (D.hover || '#ffb27a')};border-color:${light ? D.stamp + '66' : 'rgba(255,255,255,.45)'};outline:none;}
  .heart:hover svg{animation:beat 1.2s ease-in-out;}
  @keyframes beat{0%,100%{transform:scale(1);}20%{transform:scale(1.14);}40%{transform:scale(.98);}55%{transform:scale(1.08);}}

  /* the note: a card Fey wrote to you */
  .veil{
    position:fixed;inset:0;display:flex;align-items:center;justify-content:center;
    padding:max(20px,env(safe-area-inset-top,0px)) max(16px,env(safe-area-inset-right,0px)) max(20px,env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));
    background:rgba(10,16,24,.55);
    opacity:0;visibility:hidden;pointer-events:none;transition:opacity .6s ease, visibility 0s linear .6s;
  }
  .veil.on{opacity:1;visibility:visible;pointer-events:auto;transition:opacity .6s ease, visibility 0s;}
  .note{
    --paper:#fbf1e6;--pen:#2c1340;--soft:#5b4266;--rust:#c4531f;--stamp:${D.stamp};--mark:${D.mark};
    position:relative;width:100%;max-width:440px;max-height:100%;overflow:auto;overscroll-behavior:contain;
    background:
      radial-gradient(120% 80% at 0% 0%, rgba(255,214,176,.55), transparent 60%),
      radial-gradient(90% 70% at 100% 100%, rgba(242,200,214,.45), transparent 65%),
      var(--paper);
    color:var(--pen);border-radius:6px;
    box-shadow:0 1px 0 rgba(255,255,255,.7) inset, 0 40px 70px -30px rgba(0,0,0,.75), 0 12px 24px -14px rgba(0,0,0,.5);
    padding:40px 34px 30px;text-align:left;
    font-family:"Fraunces","Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;font-variation-settings:"SOFT" 100;
    transform:translateY(40px) rotate(-5deg) scale(.94);transform-origin:50% 100%;
    transition:transform .9s cubic-bezier(.2,1.3,.4,1);
    -webkit-user-select:text;user-select:text;touch-action:pan-y;outline:none;
    scrollbar-width:thin;scrollbar-color:rgba(44,19,64,.25) transparent;
  }
  .veil.on .note{transform:rotate(-1.2deg);}
  .note::before{
    content:"";position:absolute;inset:0;pointer-events:none;opacity:.35;mix-blend-mode:multiply;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .55 0 0 0 0 .42 0 0 0 0 .35 0 0 0 .22 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>");
  }
  /* a postage stamp from the door it came from, and its postmark */
  .stamp{
    position:absolute;top:22px;right:24px;width:62px;height:74px;transform:rotate(4deg);
    background:radial-gradient(circle,var(--paper) 2.3px,transparent 2.6px) -4px -4px/8px 8px, var(--stamp);
    box-shadow:0 2px 4px -2px rgba(44,19,64,.35);
  }
  .stamp>div{position:absolute;inset:5px;background:var(--stamp);color:#fff4ea;display:grid;place-content:center;text-align:center;outline:1px solid rgba(255,244,234,.35);outline-offset:-4px;}
  .stamp svg{--i:#fff4ea;--s:var(--stamp);width:22px;height:28px;display:block;margin:0 auto 2px;}
  .stamp b{display:block;font:600 8px/1.2 "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif;letter-spacing:.14em;text-transform:lowercase;}
  .postmark{
    position:absolute;top:40px;right:80px;width:64px;height:64px;border-radius:50%;
    border:1.4px solid rgba(44,19,64,.28);color:rgba(44,19,64,.4);
    display:grid;place-items:center;transform:rotate(-14deg);pointer-events:none;
    font:600 7.5px/1.3 "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif;letter-spacing:.16em;text-transform:lowercase;text-align:center;
  }
  .hello{font-style:italic;font-weight:400;font-size:25px;margin:6px 0 18px;color:var(--rust);letter-spacing:-.01em;}
  p.body{font-size:17px;line-height:1.68;font-weight:350;margin:0 0 1.05em;text-wrap:pretty;font-variation-settings:"SOFT" 100,"opsz" 18;}
  .mk{
    background:linear-gradient(100deg,transparent .2em,var(--mark) .4em,var(--mark) calc(100% - .4em),transparent calc(100% - .1em)) no-repeat 0 72%/0% .52em;
    transition:background-size 1.1s cubic-bezier(.6,0,.3,1);-webkit-box-decoration-break:clone;box-decoration-break:clone;
  }
  .veil.on .mk{background-size:100% .52em;}
  .sign{margin-top:22px;display:flex;align-items:flex-end;justify-content:space-between;gap:16px;border-top:1px dashed rgba(44,19,64,.22);padding-top:18px;}
  .name{font-style:italic;font-weight:400;font-size:46px;line-height:.9;color:var(--rust);letter-spacing:-.02em;display:flex;align-items:center;gap:10px;}
  .name svg{width:26px;height:26px;overflow:visible;fill:none;stroke:var(--rust);stroke-width:1.6;stroke-linejoin:round;margin-top:6px;}
  .sign a{
    font:600 10px/1 "Avenir Next",Avenir,"Segoe UI",system-ui,sans-serif;letter-spacing:.2em;text-transform:lowercase;color:var(--soft);text-decoration:none;
    border-bottom:1px solid rgba(44,19,64,.3);padding:12px 0 3px;white-space:nowrap;transition:color .3s,border-color .3s;
  }
  .sign a:hover,.sign a:focus-visible{color:var(--rust);border-bottom-color:var(--rust);outline:none;}
  .close{
    position:absolute;top:6px;left:8px;width:40px;height:40px;border-radius:999px;padding:0;cursor:pointer;
    background:none;border:none;color:rgba(44,19,64,.45);font:300 24px/1 system-ui,sans-serif;transition:color .3s;
  }
  .close:hover,.close:focus-visible{color:var(--pen);outline:none;}
  @media (max-width:420px){ .note{padding:38px 24px 26px;} p.body{font-size:16.5px;} .stamp{right:18px;} .postmark{right:72px;} .name{font-size:42px;} }
  @media (prefers-reduced-motion:reduce){ .note,.veil.on .note{transform:none;transition:none;} .mk{transition:none;} .heart{animation:none;opacity:1;} .heart:hover svg{animation:none;} }
</style>
<button class="heart" type="button" aria-label="A note from Fey about this experience" aria-expanded="false" aria-haspopup="dialog">
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}"/></svg>
</button>
<div class="veil" role="dialog" aria-modal="true" aria-label="A note from Fey" aria-hidden="true">
  <article class="note" tabindex="-1">
    <button class="close" type="button" aria-label="Close">&times;</button>
    <div class="stamp" aria-hidden="true"><div><svg viewBox="0 0 22 28">${G[D.glyph] || G.tear}</svg><b>door ${D.n}</b></div></div>
    <div class="postmark" aria-hidden="true"></div>
    <p class="hello">Dear you,</p>
    <div class="text"></div>
    <div class="sign">
      <div class="name">Fey <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${HEART}"/></svg></div>
      <a href="${IG}" target="_blank" rel="noopener noreferrer">AI with Fey &#8599;</a>
    </div>
  </article>
</div>`;

    /* text, built as text nodes: [[...]] becomes a highlighted span, drawn in one after another */
    const pm = root.querySelector('.postmark');
    D.name.forEach((w, i) => { if (i) pm.appendChild(document.createElement('br')); pm.appendChild(document.createTextNode(w)); });
    const box = root.querySelector('.text');
    let k = 0;
    D.p.forEach(t => {
      const p = document.createElement('p'); p.className = 'body';
      t.split(/(\[\[.*?\]\])/).forEach(part => {
        if (!part) return;
        if (part.startsWith('[[')) {
          const s = document.createElement('span'); s.className = 'mk';
          s.style.transitionDelay = (0.9 + 0.6 * k++).toFixed(1) + 's';
          s.textContent = part.slice(2, -2); p.appendChild(s);
        } else p.appendChild(document.createTextNode(part));
      });
      box.appendChild(p);
    });

    const btn = root.querySelector('.heart'), veil = root.querySelector('.veil'), note = root.querySelector('.note'), close = root.querySelector('.close');
    const isOpen = () => veil.classList.contains('on');
    const open = on => {
      veil.classList.toggle('on', on);
      veil.setAttribute('aria-hidden', String(!on));
      btn.setAttribute('aria-expanded', String(on));
      if (on) { note.scrollTop = 0; close.focus({ preventScroll: true }); } else btn.focus({ preventScroll: true });
    };
    btn.addEventListener('click', () => open(!isOpen()));
    close.addEventListener('click', () => open(false));
    veil.addEventListener('click', e => { if (e.target === veil) open(false); });
    root.addEventListener('keydown', e => {
      if (e.key === 'Escape' && isOpen()) { e.preventDefault(); open(false); }
      if (e.key === 'Tab' && isOpen()) { /* keep focus inside the card */
        const f = [close, root.querySelector('.sign a')];
        const i = f.indexOf(root.activeElement);
        e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    /* Escape closes it wherever focus has wandered; while open, keys don't reach the experience */
    window.addEventListener('keydown', e => {
      if (!isOpen()) return;
      if (e.key === 'Escape') { e.preventDefault(); open(false); }
      if (e.composedPath()[0] && !host.contains(e.target) && e.target !== host) e.stopImmediatePropagation();
    }, true);
    /* nothing that happens on the heart or the card reaches the experience underneath */
    ['pointerdown', 'pointerup', 'pointermove', 'mousedown', 'mouseup', 'mousemove', 'touchstart', 'touchmove', 'touchend',
      'click', 'dblclick', 'keydown', 'keyup', 'keypress', 'wheel', 'contextmenu'].forEach(t =>
      host.addEventListener(t, e => e.stopPropagation()));

    document.body.appendChild(host);
  }

  if (document.body) mount(); else document.addEventListener('DOMContentLoaded', mount);
})();
