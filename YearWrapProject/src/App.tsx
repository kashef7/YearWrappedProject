import { motion } from 'framer-motion';
import Slides, { type SlideData } from './components/Slides';
import QuizSlide, { type QuizOption } from './components/QuizSlide';
import FloatingMemory from './components/FloatingMemory';
import '../public/css/App.css';

function App() {
  const sweetTalkQuizOptions: QuizOption[] = [
    { id: 'soul', content: { kind: 'image', src: '/imgs/rohy.jpeg', alt: 'memory' }, isCorrect: true },
    { id: 'heart', content: { kind: 'image', src: '/imgs/heart.jpeg', alt: 'memory' }, isCorrect: false },
    { id: 'life', content: { kind: 'image', src: '/imgs/hyaty.jpeg', alt: 'memory' }, isCorrect: false },
    { id: 'love', content: { kind: 'image', src: '/imgs/habiby.jpeg', alt: 'memory' }, isCorrect: false }
  ];

  const clayDateTalkQuizOptions: QuizOption[] = [
    { id: 'soul', content: { kind: 'image', src: '/imgs/meClayDate.jpeg', alt: 'memory' }, isCorrect: false },
    { id: 'heart', content: { kind: 'image', src: '/imgs/herClayDate.jpeg', alt: 'memory' }, isCorrect: true }
  ];

  const passwordQuizOptions: QuizOption[] = [
    { id: 'soul', content: { kind: 'text', value: '147085' }, isCorrect: false },
    { id: 'heart', content: { kind: 'text', value: '260605' }, isCorrect: false },
    { id: 'life', content: { kind: 'text', value: '193168' }, isCorrect: false },
    { id: 'love', content: { kind: 'text', value: '168193' }, isCorrect: true }
  ];

  const memoryGuessQuizOptions: QuizOption[] = [
    { id: 'concert', content: { kind: 'image', src: '/imgs/post1.jpeg', alt: 'memory' }, isCorrect: false },
    { id: 'fav', content: { kind: 'image', src: '/imgs/favPost.jpeg', alt: 'memory' }, isCorrect: true },
    { id: 'coffee', content: { kind: 'image', src: '/imgs/post2.jpeg', alt: 'memory' }, isCorrect: false },
    { id: 'grad', content: { kind: 'image', src: '/imgs/post3.jpeg', alt: 'memory' }, isCorrect: false }
  ];

  const floatingLove = [
    { id: '1', src: '/imgs/love1.jpeg', x: -220, y: -160, size: 140 },
    { id: '2', src: '/imgs/love2.jpeg', x: -40, y: -130, size: 120 },
    { id: '3', src: '/imgs/love3.jpeg', x: 150, y: -110, size: 110 },
    { id: '4', src: '/imgs/love4.jpeg', x: 220, y: 40, size: 95 },
    { id: '5', src: '/imgs/love5.jpeg', x: -220, y: 40, size: 110 },
    { id: '6', src: '/imgs/love3.jpeg', x: 70, y: 160, size: 105 },
    { id: '7', src: '/imgs/love2.jpeg', x: -80, y: 180, size: 115 }
  ];

  const floatingHearts = Array.from({ length: 14 }, (_, i) => ({
    id: `h-${i}`,
    left: (i * 7) % 100,
    delay: i * 0.3,
    duration: 4 + (i % 4),
    size: 1 + (i % 5) * 0.2
  }));

  const slides: SlideData[] = [
    {
      id: 1,
      bgColor: 'linear-gradient(135deg, #fff5f7 0%, #ffd6e8 60%, #f3e8ff 100%)',
      introTexts: ['Get ready...', 'Here we go 🤍'],
      content: (
        <div className="slide-container">
          <motion.h1 initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }}>
            Welcome to Youssef & Jana
          </motion.h1>
          <img src="/imgs/Ilovemygf.jpeg" style={{ width: 200, height: 300, borderRadius: 10 }} />
        </div>
      )
    },
    {
      id: 2,
      bgColor: 'linear-gradient(135deg, #fff0f3 0%, #ffc1d9 60%, #eadcff 100%)',
      introTexts: ['This year...', 'was special'],
      content: <h2>Lets start 🤍</h2>
    },
    {
      id: 3,
      bgColor: 'linear-gradient(135deg, #fff7fa 0%, #ffcade 60%, #e9ddff 100%)',
      introTexts: ['قولتيلي بحبك'],
      content: (
        <div>
          <h1>❤️ ٣٥ مرة</h1>
          {floatingLove.map(m => <FloatingMemory key={m.id} {...m} />)}
        </div>
      )
    },
    {
      id: 4,
      bgColor: 'linear-gradient(135deg, #fff4f8 0%, #f6c1dd 60%, #e3d4ff 100%)',
      introTexts: ['وحشتيني'],
      content: <h1>❤️ ١٠ مرات</h1>
    },
    {
      id: 5,
      bgColor: 'linear-gradient(135deg, #fff8fb 0%, #ffd1e6 60%, #ead9ff 100%)',
      introTexts: ['خرجنا سوا'],
      content: <h1>😱 ١٢ مرة</h1>
    },
    {
      id: 6,
      bgColor: 'linear-gradient(135deg, #fff6fa 0%, #ffcce0 60%, #f0e6ff 100%)',
      introTexts: ['احلى خمس خروجات'],
      content: <h2>Moments 🤍</h2>
    },
    {
      id: 7,
      bgColor: 'linear-gradient(135deg, #fff2f6 0%, #ffbcd4 60%, #e6dbff 100%)',
      introTexts: ['اتصورنا كتير'],
      content: <h1>📸 ١٠٩ صورة</h1>
    },
    {
      id: 8,
      bgColor: 'linear-gradient(135deg, #fff9fc 0%, #ffd6ea 60%, #efe4ff 100%)',
      introTexts: ['صورنا الفيفوريت'],
      content: <h2>Top Photos 🤍</h2>
    },
    {
      id: 9,
      bgColor: 'linear-gradient(135deg, #fff1f5 0%, #ffc2da 60%, #e8dcff 100%)',
      introTexts: ['كويز'],
      content: (
        <QuizSlide
          question="ايه اكتر دلع بحبه؟"
          options={sweetTalkQuizOptions}
          accentColor="#ff8fcf"
          revealMessage="روحي 🤍"
        />
      )
    },
    {
      id: 10,
      bgColor: 'linear-gradient(135deg, #fff6f9 0%, #ffb8d2 60%, #efe2ff 100%)',
      introTexts: ['كويز تاني'],
      content: (
        <QuizSlide
          question="اكتر صورة بحبها؟"
          options={memoryGuessQuizOptions}
          accentColor="#ff9adf"
          revealMessage="قمر دايما"
        />
      )
    },
    {
      id: 11,
      bgColor: 'linear-gradient(135deg, #fff3f7 0%, #ffd0e3 60%, #f2e9ff 100%)',
      introTexts: ['باسورد'],
      content: (
        <QuizSlide
          question="باسورد موبايلي؟"
          options={passwordQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="عشانك 🤍"
        />
      )
    },
    {
      id: 12,
      bgColor: 'linear-gradient(135deg, #fff7fb 0%, #ffc7df 60%, #eaddff 100%)',
      introTexts: ['كلاي ديت'],
      content: (
        <QuizSlide
          question="مين كسب؟"
          options={clayDateTalkQuizOptions}
          accentColor="#ff8ddf"
          revealMessage="انتي 🤍"
        />
      )
    },
    {
      id: 15,
      bgColor: 'linear-gradient(135deg, #fff2f8 0%, #ffbdd8 60%, #e6d9ff 100%)',
      introTexts: ['The best part'],
      content: (
        <div>
          <h2>Was YOU ❤️</h2>
          {floatingHearts.map(h => (
            <motion.span key={h.id} style={{ left: `${h.left}%`, fontSize: `${h.size}rem` }}>❤️</motion.span>
          ))}
        </div>
      )
    },
    {
      id: 16,
      bgColor: 'linear-gradient(135deg, #fff5fa 0%, #ffdbe9 60%, #f1e7ff 100%)',
      content: (
        <div>
          <h1>Thank You 🤍</h1>
          <img src="/imgs/byebyegif.gif" style={{ width: 220, borderRadius: 12 }} />
        </div>
      )
    }
  ];

  return <Slides slides={slides} />;
}

export default App;
