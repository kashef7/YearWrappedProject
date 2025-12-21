import { motion } from 'framer-motion'; 
import Slides, { type SlideData } from './components/Slides';
import QuizSlide, { type QuizOption } from './components/QuizSlide';
import FloatingMemory from './components/FloatingMemory';
import '../public/css/App.css';

function App() {
  const sweetTalkQuizOptions: QuizOption[] = [
    { id: 'soul',content: { kind: 'image', src: '/imgs/rohy.jpeg', alt: 'Concert lights memory' }, isCorrect: true },
    { id: 'heart', content: { kind: 'image', src: '/imgs/heart.jpeg', alt: 'Concert lights memory' },isCorrect: false },
    { id: 'life', content: { kind: 'image', src: '/imgs/hyaty.jpeg', alt: 'Concert lights memory' }, isCorrect: false },
    { id: 'love', content: { kind: 'image', src: '/imgs/habiby.jpeg', alt: 'Concert lights memory' }, isCorrect: false }
  ];

  const clayDateTalkQuizOptions: QuizOption[] = [
    { id: 'soul',content: { kind: 'image', src: '/imgs/meClayDate.jpeg', alt: 'Concert lights memory' }, isCorrect: false },
    { id: 'heart', content: { kind: 'image', src: '/imgs/herClayDate.jpeg', alt: 'Concert lights memory' },isCorrect: true },
  ];

  const passwordQuizOptions: QuizOption[] = [
    { id: 'soul', content: { kind: 'text', value: '147085' }, isCorrect: false },
    { id: 'heart', content: { kind: 'text', value: '260605' }, isCorrect: false },
    { id: 'life', content: { kind: 'text', value: '193168' }, isCorrect: false },
    { id: 'love', content: { kind: 'text', value: '168193' }, isCorrect: true }
  ];

  const memoryGuessQuizOptions: QuizOption[] = [
    {
      id: 'concert-glow',
      content: { kind: 'image', src: '../public/imgs/post1.jpeg', alt: 'Concert lights memory' },
      isCorrect: false
    },
    {
      id: 'sunset-giggles',
      content: { kind: 'image', src: '../public/imgs/favPost.jpeg', alt: 'Sunset giggles' },
      isCorrect: true
    },
    {
      id: 'coffee-date',
      content: { kind: 'image', src: '../public/imgs/post2.jpeg', alt: 'Coffee date selfie' },
      isCorrect: false
    },
    {
      id: 'grad-steps',
      content: { kind: 'image', src: '../public/imgs/post3.jpeg', alt: 'Graduation steps pose' },
      isCorrect: false
    }
  ];

  const floatingLove = [
    { id: 'memory-one', src: '/imgs/love1.jpeg', x: -220, y: -160, size: 140 },
    { id: 'memory-two', src: '/imgs/love2.jpeg', x: -40, y: -130, size: 120 },
    { id: 'memory-three', src: '/imgs/love3.jpeg', x: 150, y: -110, size: 110 },
    { id: 'memory-four', src: '/imgs/love4.jpeg', x: 220, y: 40, size: 95 },
    { id: 'memory-five', src: '/imgs/love5.jpeg', x: -220, y: 40, size: 110 },
    { id: 'memory-six', src: '/imgs/love3.jpeg', x: 70, y: 160, size: 105 },
    { id: 'memory-seven', src: '/imgs/love2.jpeg', x: -80, y: 180, size: 115 },
    { id: 'memory-eight', src: '/imgs/love4.jpeg', x: 200, y: 180, size: 100 },
    { id: 'memory-nine', src: '/imgs/love1.jpeg', x: -10, y: 40, size: 125 },
    { id: 'memory-ten', src: '/imgs/love5.jpeg', x: -200, y: -10, size: 120 },
    { id: 'memory-eleven', src: '/imgs/love2.jpeg', x: 40, y: -220, size: 110 },
    { id: 'memory-twelve', src: '/imgs/love3.jpeg', x: 230, y: -40, size: 105 },
    { id: 'memory-thirteen', src: '/imgs/love4.jpeg', x: -40, y: 20, size: 100 },
    { id: 'memory-fourteen', src: '/imgs/love1.jpeg', x: 120, y: 220, size: 115 }
  ];

  const floatingWa74 = [
    { id: 'memory-one', src: '/imgs/wa741.jpeg', x: -220, y: -170, size: 140 },
    { id: 'memory-two', src: '/imgs/wa742.jpeg', x: -60, y: -120, size: 120 },
    { id: 'memory-three', src: '/imgs/wa743.jpeg', x: 140, y: -100, size: 110 },
    { id: 'memory-four', src: '/imgs/wa743.jpeg', x: 220, y: 0, size: 95 },
    { id: 'memory-five', src: '/imgs/wa742.jpeg', x: -200, y: 30, size: 110 },
    { id: 'memory-six', src: '/imgs/wa741.jpeg', x: 100, y: 170, size: 120 },
    { id: 'memory-seven', src: '/imgs/wa742.jpeg', x: -80, y: 190, size: 100 },
    { id: 'memory-eight', src: '/imgs/wa743.jpeg', x: 210, y: 150, size: 105 },
    { id: 'memory-nine', src: '/imgs/wa741.jpeg', x: 0, y: 30, size: 115 },
    { id: 'memory-ten', src: '/imgs/wa742.jpeg', x: -230, y: -30, size: 120 },
    { id: 'memory-eleven', src: '/imgs/wa743.jpeg', x: 60, y: -220, size: 110 },
    { id: 'memory-twelve', src: '/imgs/wa741.jpeg', x: 240, y: -60, size: 105 },
    { id: 'memory-thirteen', src: '/imgs/wa742.jpeg', x: -20, y: 230, size: 100 },
    { id: 'memory-fourteen', src: '/imgs/wa743.jpeg', x: 150, y: 220, size: 115 }
  ];

  const floatingMemories = [
    { id: 'memory-one', src: '/imgs/ASUpowePuffMedal.jpeg', x: -220, y: -170, size: 135 },
    { id: 'memory-two', src: '/imgs/ClayDateNormal.jpeg', x: -20, y: -130, size: 115 },
    { id: 'memory-three', src: '/imgs/CUsunset.jpeg', x: 170, y: -100, size: 120 },
    { id: 'memory-four', src: '/imgs/HeartASULongHair.jpeg', x: 220, y: 60, size: 105 },
    { id: 'memory-five', src: '/imgs/HeartHerBirthday.jpeg', x: -220, y: 30, size: 110 },
    { id: 'memory-six', src: '/imgs/CUsunset.jpeg', x: 80, y: 180, size: 100 },
    { id: 'memory-seven', src: '/imgs/HeartHerBirthday.jpeg', x: -60, y: 190, size: 95 }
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
      bgColor: 'linear-gradient(135deg, #fffafa 0%, #ffd1dc 55%, #e0f2ff 100%)',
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
              src='/imgs/Ilovemygf.jpeg' 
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
      bgColor: 'linear-gradient(135deg, #fff9e6 0%, #ffc0cb 55%, #f0f8ff 100%)',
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
      bgColor: 'linear-gradient(135deg, #fff5f0 0%, #ffb7b2 55%, #e8fdfa 100%)',
      introTexts: ['ٌقولتيلي بحبك'],
      content: (
        <div className="slide-container">
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
          >
          ❤️٣٥ مرة
          </motion.h1>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
            {floatingLove.map(memory => (
              <FloatingMemory key={memory.id} {...memory} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 4,
      bgColor: 'linear-gradient(135deg, #fff0f5 0%, #ffdde1 55%, #e6e6fa 100%)',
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
            {floatingWa74.map(memory => (
              <FloatingMemory key={memory.id} {...memory} />
            ))}
          </div>
        </div>
      )
    },
    {
      id: 5,
      bgColor: 'linear-gradient(135deg, #fffdf0 0%, #ffe4e1 55%, #d1f2ff 100%)',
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
      bgColor: 'linear-gradient(135deg, #fffff0 0%, #ffdab9 55%, #e0ffff 100%)',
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
              { text: '8/12', image: '/imgs/ClayDateNormal.jpeg'},
              { text: '15/10', image: '/imgs/StandingCU.jpeg'},
              { text: '17/2', image: '/imgs/StandingASU.jpeg'},
              { text: '22/6', image: '/imgs/HeartMybirthday.jpeg'},
              { text: '20/11', image: '/imgs/HeartShortHairASU.jpeg'}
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
                <span style={{ fontWeight: 'bold', minWidth: '30px' }}>{i + 1}</span>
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
      bgColor: 'linear-gradient(135deg, #fef9e7 0%, #fbc2eb 55%, #a6c1ee 100%)',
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
      bgColor: 'linear-gradient(135deg, #fff5e6 0%, #ffecd2 55%, #e0f7fa 100%)',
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
              { text: '', image: '/imgs/StandingCU.jpeg'},
              { text: '', image: '/imgs/HeartASULongHair.jpeg'},
              { text: '', image: '/imgs/Ilovemygf.jpeg'},
              { text: '', image: '/imgs/StandingASU.jpeg'},
              { text: '', image: '/imgs/HeartMybirthday.jpeg'}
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
                <span style={{ fontWeight: 'bold', minWidth: '30px' }}>{i + 1}</span>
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
      bgColor: 'linear-gradient(135deg, #fff7f0 0%, #ffd1ba 55%, #e1f5fe 100%)',
      introTexts: ['كويز على السريع'],
      content: (
        <QuizSlide
          question="ايه اكتر دلع بحبه غير يويو طبعا🤔"
          options={sweetTalkQuizOptions}
          accentColor="#5cffb6"
          revealMessage="روحي طبعا ده عامل ستار لفويس بتقوليها فيه"
        />
      )
    },
    {
      id: 10,
      bgColor: 'linear-gradient(135deg, #fffdfa 0%, #fef3e2 55%, #e0f2f1 100%)',
      introTexts: ["اكتر صورة بحبها🤔"],
      content: (
        <QuizSlide
          question="اكتر بوست بحبه🤔"
          options={memoryGuessQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="قمر في كله كده كده"
        />
      )
    },
    {
      id: 11,
      bgColor: 'linear-gradient(135deg, #fff0f5 0%, #fcfcfc 55%, #e3f2fd 100%)',
      introTexts: ['هموتك لو معرفتيهاش ديه', 'ايه باسورد الموبايل بتاعي🤔'],
      content: (
        <QuizSlide
          question="ايه باسورد الموبايل بتاعي🤔"
          options={passwordQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="مغيره عشانككك بس"
        />
      )
    },
    {
      id: 12,
      bgColor: 'linear-gradient(135deg, #fff9f9 0%, #ffe4b5 55%, #e1f5fe 100%)',
      introTexts: ["طبعا الجايه ديه معروفة مش محتاج اسئل"],
      content: (
        <QuizSlide
          question="مين كسب في الكلاي ديت🤔"
          options={clayDateTalkQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="عشان يومي يعدي بس"
        />
      )
    },
    {
      id: 14,
      bgColor: 'linear-gradient(135deg, #fffaf0 0%, #ffc3a0 55%, #b2fefa 100%)',
      introTexts: ['كانت سنه طويييلة','"و فيها هايلايتس كتييير','"بس التوب كانوا'],
      content: (
        <div className="slide-container" style={{ padding: '1.5rem' }}>
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            style={{ fontSize: '2rem' }}
          >
            This Years Top Highlights
          </motion.h2>
          <motion.ul style={{ listStyle: 'none', padding: 0, marginTop: '12px' }}>
            {[
              { text: 'طنط و منه عرفوا عني', image: '/imgs/refa3ySticker.jpeg'},
              { text: 'Clay Date', image: '/imgs/ClayDateNormal.jpeg'},
              { text: 'لما جيتي الجامعة', image: '/imgs/StandingCU.jpeg'},
              { text: 'يوم الجامعة الطويييل', image: '/imgs/StandingASU.jpeg'},
              { text: 'الشنطة', image: '/imgs/Bag.jpeg'}
            ].map((item, i) => (
              <motion.li
                key={item.text}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + i * 0.2 }}
                style={{ 
                  fontSize: '1.2rem',
                  margin: '12px 0',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px'
                }}
              >
                <span style={{ fontWeight: 'bold', minWidth: '30px' }}>{i + 1}</span>
                <img 
                  src={item.image} 
                  alt={item.text}
                  style={{ 
                    width: '80px',
                    height: '80px',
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
      id: 15,
      bgColor: 'linear-gradient(135deg, #fff9c4 0%, #ffccbc 55%, #e1f5fe 100%)',
      introTexts: ['This year was amazing',"filled with sad and happy moments","Bas keda keda","what made these moments special","Was YOU🫵❤️"],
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
            كل سنه و احنا مع بعض دايما و عقبال العمر كله و انت جمبي و جنجونتي انا بس❤️
          </motion.h2>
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
      bgColor: 'linear-gradient(135deg, #fff5f5 0%, #ffdfd3 55%, #e0c3fc 100%)',
      content: (
        <div className="slide-container">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
          >
            Thank You!``
          </motion.h1>
          <div style={{ marginTop: '2rem' }}>
            <img
              src="/imgs/byebyegif.gif"
              alt="Goodbye animation"
              style={{ width: '220px', height: '220px', objectFit: 'cover', borderRadius: '12px' }}
            />
          </div>
        </div>
      )
    }
  ];

  return (
    <Slides slides={slides} />
  );
}

export default App
