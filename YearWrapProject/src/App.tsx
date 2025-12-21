import { motion } from 'framer-motion';
import Slides, { type SlideData } from './components/Slides';
import QuizSlide, { type QuizOption } from './components/QuizSlide';
import FloatingMemory from './components/FloatingMemory';
import '../public/css/App.css';

function App() {
  const sweetTalkQuizOptions: QuizOption[] = [
    { id: 'soul', content: { kind: 'text', value: 'يا روحي' }, isCorrect: true },
    { id: 'heart', content: { kind: 'text', value: 'يا قلبي' }, isCorrect: false },
    { id: 'life', content: { kind: 'text', value: 'يا حياتي' }, isCorrect: false },
    { id: 'love', content: { kind: 'text', value: 'حبي' }, isCorrect: false }
  ];

  const memoryGuessQuizOptions: QuizOption[] = [
    {
      id: 'concert-glow',
      content: { kind: 'image', src: '/imgs/IMG_5666.jpeg', alt: 'Concert lights memory' },
      isCorrect: false
    },
    {
      id: 'sunset-giggles',
      content: { kind: 'image', src: '/imgs/IMG_5666.jpeg', alt: 'Sunset giggles' },
      isCorrect: true
    },
    {
      id: 'coffee-date',
      content: { kind: 'image', src: '/imgs/IMG_5666.jpeg', alt: 'Coffee date selfie' },
      isCorrect: false
    },
    {
      id: 'grad-steps',
      content: { kind: 'image', src: '/imgs/IMG_5666.jpeg', alt: 'Graduation steps pose' },
      isCorrect: false
    }
  ];

  const floatingMemories = [
    { id: 'memory-one', src: '/imgs/IMG_5666.jpeg', x: -180, y: -150, size: 140 },
    { id: 'memory-two', src: '/imgs/IMG_5666.jpeg', x: 110, y: -90 },
    { id: 'memory-three', src: '/imgs/IMG_5666.jpeg', x: -20, y: 90, size: 110 },
    { id: 'memory-four', src: '/imgs/IMG_5666.jpeg', x: 190, y: 40, size: 95 },
    { id: 'memory-five', src: '/imgs/IMG_5666.jpeg', x: -200, y: 80 }
  ];

  const floatingHearts = Array.from({ length: 14 }, (_, index) => ({
    id: `heart-${index}`,
    left: (index * 7 + 5) % 100,
    delay: index * 0.35,
    duration: 4 + (index % 4) * 0.6,
    size: 1 + (index % 5) * 0.2
  }));

  const slides: SlideData[] = [
    {
      id: 1,
      bgColor: '#b74068ff',
      introTexts: ['Get ready...', 'Here we go🤩!'],
      content: (
        <div className="slide-container">
          <motion.h1
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Welcome to Youssef and Jana's Year wrap
          </motion.h1>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5, type: 'spring' }}
            style={{ fontSize: '5rem', marginTop: '20px' }}
          >
            <img 
              src='/imgs/IMG_5666.jpeg' 
              style={{ 
                width: '200px', 
                height: '300px', 
                objectFit: 'cover',
                borderRadius: '8px'
              }}
            />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ delay: 0.8 }}
            style={{ marginTop: '20px' }}
          >
            Tap right to continue and left to go back
          </motion.p>
        </div>
      )
    },
    
    {
      id: 2,
      bgColor: '#0099FF',
      introTexts: ['This year was amazing...', 'So many moments!'],
      content: (<div className="slide-container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            Lets begin with some stats🤓
          </motion.h2>
        </div>
      )
    },
    {
      id: 3,
      bgColor: '#1c5a16ff',
      introTexts: ['ٌقولتيلي بحبك'],
      content: (
        <div className="slide-container">
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
          🥰٥٠ مرة
          </motion.h1>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {floatingMemories.map(memory => (
              <FloatingMemory key={memory.id} {...memory} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 4,
      bgColor: '#1c5a16ff',
      introTexts: ['ٌوحشتنيي'],
      content: (
        <div className="slide-container">
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
          ١٠ مرات❤️
ياريت نشتغل على نفسنا السنا الجاية🫵🏼
          </motion.h1>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {floatingMemories.map(memory => (
              <FloatingMemory key={memory.id} {...memory} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 5,
      bgColor: '#74083eff',
      introTexts: ['خرجنا سوا'],
      content: (
        <div className="slide-container">
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
          😱١٢ مرة بحالهم
          </motion.h1>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {floatingMemories.map(memory => (
              <FloatingMemory key={memory.id} {...memory} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 6,
      bgColor: '#74083eff',
      introTexts: ['بس من ال 12 دول كان فيه خمسة هما السبيشال',],
      content: (
        <div className="slide-container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            أحلى خمس خروجات
          </motion.h2>
          <motion.ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
            {[
              { text: 'Graduation', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'},
              { text: 'Travel', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'}
            ].map((item, i) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.2 }}
                style={{ 
                  fontSize: '1.5rem', 
                  margin: '20px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px'
                }}
              >
                <span style={{ fontWeight: 'bold', minWidth: '30px' }}>{i + 1})</span>
                <img 
                  src={item.image} 
                  alt={item.text}
                  style={{ 
                    width: '100px', 
                    height: '100px', 
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }} 
                />
                <span>{item.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      )
    },
    {
      id: 7,
      bgColor: '#74083eff',
      introTexts: ['اتصورنا كتييييير مع بعض',"اتصورنا"],
      content: (
        <div
          className="slide-container"
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            padding: '2rem',
            overflow: 'hidden'
          }}
        >
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.7 }}
          >
          📸١٠٩ صورة
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.85)' }}
          >
          
          </motion.p>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {floatingMemories.map(memory => (
              <FloatingMemory key={memory.id} {...memory} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 8,
      bgColor: '#74083eff',
      introTexts: ['بس طبعا كان في صور هي الفيفوريت🤩',],
      content: (
        <div className="slide-container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            أحلى خمس صور
          </motion.h2>
          <motion.ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
            {[
              { text: 'Graduation', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'},
              { text: 'Travel', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'}
            ].map((item, i) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.2 }}
                style={{ 
                  fontSize: '1.5rem', 
                  margin: '20px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '15px'
                }}
              >
                <span style={{ fontWeight: 'bold', minWidth: '30px' }}>{i + 1})</span>
                <img 
                  src={item.image} 
                  alt={item.text}
                  style={{ 
                    width: '100px', 
                    height: '100px', 
                    objectFit: 'cover',
                    borderRadius: '8px'
                  }} 
                />
                <span>{item.text}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      )
    },
    {
      id: 9,
      bgColor: '#2a0b39ff',
      introTexts: ['جاهزين؟', 'جولة كويز دلع!'],
      content: (
        <QuizSlide
          question="اي لقب دلع استخدمناه اكتر خلال السنة؟"
          options={sweetTalkQuizOptions}
          accentColor="#5cffb6"
          revealMessage="The real MVP of our sweet talk was..."
        />
      )
    },
    {
      id: 10,
      bgColor: '#1b1230',
      introTexts: ['خمنوا الصورة المفضلة', 'ركزوا في التفاصيل 👀'],
      content: (
        <QuizSlide
          question="اي صورة كانت اكتر لقطة ضحك سريعة؟"
          options={memoryGuessQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="لقطة الغروب كانت اجمد لقطة السنة!"
        />
      )
    },
    {
      id: 11,
      bgColor: '#1b1230',
      introTexts: ['خمنوا الصورة المفضلة', 'ركزوا في التفاصيل 👀'],
      content: (
        <QuizSlide
          question="اي صورة كانت اكتر لقطة ضحك سريعة؟"
          options={memoryGuessQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="لقطة الغروب كانت اجمد لقطة السنة!"
        />
      )
    },
    {
      id: 12,
      bgColor: '#1b1230',
      introTexts: ['خمنوا الصورة المفضلة', 'ركزوا في التفاصيل 👀'],
      content: (
        <QuizSlide
          question="اي صورة كانت اكتر لقطة ضحك سريعة؟"
          options={memoryGuessQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="لقطة الغروب كانت اجمد لقطة السنة!"
        />
      )
    },
    {
      id: 13,
      bgColor: '#1b1230',
      introTexts: ['خمنوا الصورة المفضلة', 'ركزوا في التفاصيل 👀'],
      content: (
        <QuizSlide
          question="اي صورة كانت اكتر لقطة ضحك سريعة؟"
          options={memoryGuessQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="لقطة الغروب كانت اجمد لقطة السنة!"
        />
      )
    },
    {
      id: 14,
      bgColor: '#74083eff',
      introTexts: ['كانت سنه طويييلة',"و فيها هايلايتس كتييير","بس التوب كانوا"],
      content: (
        <div className="slide-container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
            This Years Top Highlights
          </motion.h2>
          <motion.ul style={{ marginTop: '20px', listStyle: 'none', padding: 0, textAlign: 'left' }}>
            {[
              { text: 'Graduation', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'},
              { text: 'Travel', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'},
              { text: 'New Job', image: '/imgs/IMG_5666.jpeg'}
            ].map((item, i) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.2 }}
                style={{ 
                  fontSize: '2rem', 
                  margin: '20px 0',
                  fontWeight: 600
                }}
              >
                <span style={{ marginRight: '8px' }}>{i + 1})</span>
                {item.text}
              </motion.li>
            ))}
          </motion.ul>
        </div>
      )
    },
    {
      id: 15,
      bgColor: '#7d114f',
      introTexts: ['مطر قلوب', 'رسالة عشوائية من القلب'],
      content: (
        <div
          className="slide-container"
          style={{ position: 'relative', overflow: 'hidden', height: '100%', paddingBottom: '4rem' }}
        >
          <motion.h2
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Random love note incoming 💌
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ maxWidth: '480px', marginTop: '1rem', lineHeight: 1.5 }}
          >
            مفيش سبب محدد، بس حبيت افكرك انك اجمد حاجة حصلت ليا السنة دي،
            وكل مرة بشوف ضحكتك الدنيا فعلاً بتروق.
          </motion.p>
          <div className="heart-rain">
            {floatingHearts.map(heart => (
              <motion.span
                key={heart.id}
                className="floating-heart"
                initial={{ y: '-10%', opacity: 0, scale: 0.8 }}
                animate={{ y: '200%', opacity: [0, 1, 1, 0], scale: [0.8, 1.1, 0.9] }}
                transition={{
                  duration: heart.duration,
                  delay: heart.delay,
                  repeat: Infinity,
                  ease: 'easeInOut'
                }}
                style={{
                  left: `${heart.left}%`,
                  fontSize: `${heart.size}rem`
                }}
              >
                ❤️
              </motion.span>
            ))}
          </div>
        </div>
      )
    },
    {
      id: 16,
      bgColor: '#FFAA00',
      content: (
        <div className="slide-container">
          <motion.h1
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            Thank You!
          </motion.h1>
        </div>
      )
    }
  ];

  return (
    <Slides slides={slides} />
  );
}

export default App
