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
      content: { kind: 'image', src: '/imgs/post1.jpeg', alt: 'Concert lights memory' },
      isCorrect: false
    },
    {
      id: 'sunset-giggles',
      content: { kind: 'image', src: '/imgs/favPost.jpeg', alt: 'Sunset giggles' },
      isCorrect: true
    },
    {
      id: 'coffee-date',
      content: { kind: 'image', src: '/imgs/post2.jpeg', alt: 'Coffee date selfie' },
      isCorrect: false
    },
    {
      id: 'grad-steps',
      content: { kind: 'image', src: '/imgs/post3.jpeg', alt: 'Graduation steps pose' },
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
    { id: 'memory-nine', src: '/imgs/love1.jpeg', x: -10, y: 90, size: 125 },
    { id: 'memory-ten', src: '/imgs/love5.jpeg', x: -200, y: -10, size: 120 },
    { id: 'memory-eleven', src: '/imgs/love2.jpeg', x: 40, y: -220, size: 110 },
    { id: 'memory-twelve', src: '/imgs/love3.jpeg', x: 230, y: -40, size: 105 },
    { id: 'memory-thirteen', src: '/imgs/love4.jpeg', x: -80, y: -270, size: 100 },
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
    { id: 'memory-nine', src: '/imgs/wa741.jpeg', x: 0, y: 340, size: 115 },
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
      bgColor: 'linear-gradient(135deg, #f8dbe6 0%, #ff95b3 55%, #9dc4ff 100%)',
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
              src='/imgs/baby.jpeg' 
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
      bgColor: 'linear-gradient(135deg, #f6d6b8 0%, #ff89a5 55%, #a7c0ff 100%)',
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
      bgColor: 'linear-gradient(135deg, #f6c9ba 0%, #ff7d73 55%, #7adbc9 100%)',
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
      bgColor: 'linear-gradient(135deg, #f3c3d8 0%, #ff7f9b 55%, #9d90ff 100%)',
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
      bgColor: 'linear-gradient(135deg, #f4cdbd 0%, #ff8475 55%, #7dc2f8 100%)',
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
      bgColor: 'linear-gradient(135deg, #f1d29d 0%, #ff8a58 55%, #6fe3ff 100%)',
      introTexts: ['بس من ال 12 دول كان فيه خمسة هما السبيشال',],
      content: (
        <div className="slide-container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}
          >
            أحلى خمس خروجات
          </motion.h2>
          <motion.ul
            style={{
              listStyle: 'none',
              padding: 0,
              marginTop: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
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
                  fontSize: '1.15rem', 
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <span style={{ fontWeight: 'bold', minWidth: '24px' }}>{i + 1}</span>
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
      id: 7,
      bgColor: 'linear-gradient(135deg, #f2c88c 0%, #f674c3 55%, #5b82e0 100%)',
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
            style={{ marginTop: '1rem', color: 'rgba(35,25,55,0.85)' }}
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
      bgColor: 'linear-gradient(135deg, #f2c596 0%, #ffa055 55%, #5ed1dd 100%)',
      introTexts: ['بس طبعا كان في صور هي الفيفوريت🤩',],
      content: (
        <div className="slide-container">
          <motion.h2
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            style={{ fontSize: '1.85rem', marginBottom: '0.5rem' }}
          >
            أحلى خمس صور
          </motion.h2>
          <motion.ul
            style={{
              listStyle: 'none',
              padding: 0,
              marginTop: '10px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}
          >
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
                  fontSize: '1.15rem', 
                  margin: 0,
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}
              >
                <span style={{ fontWeight: 'bold', minWidth: '24px' }}>{i + 1}</span>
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
      id: 9,
      bgColor: 'linear-gradient(135deg, #f3c2a4 0%, #ff884f 55%, #5dbcf9 100%)',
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
      bgColor: 'linear-gradient(135deg, #f5cab4 0%, #ffad4a 55%, #55c4bd 100%)',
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
      bgColor: 'linear-gradient(135deg, #f1bad1 0%, #f2a3ce 55%, #6ba8ed 100%)',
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
      bgColor: 'linear-gradient(135deg, #f1b0b0 0%, #ff9b40 55%, #54bafb 100%)',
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
      bgColor: 'linear-gradient(135deg, #f0b48d 0%, #ff7b3c 55%, #35e0cf 100%)',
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
      bgColor: 'linear-gradient(135deg, #eec35f 0%, #ff946f 55%, #4db0f3 100%)',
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
      bgColor: 'linear-gradient(135deg, #efa6b5 0%, #ff856a 55%, #8c63f4 100%)',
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
