import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import ResultPopup, { type ResultStatus } from './ResultPopup';

export type QuizStage = 'question' | 'drumroll' | 'reveal';

export type QuizOptionContent =
  | { kind: 'text'; value: string }
  | { kind: 'image'; src: string; alt: string };

export interface QuizOption {
  id: string;
  content: QuizOptionContent;
  isCorrect: boolean;
}

interface QuizSlideProps {
  question: string;
  options: QuizOption[];
  accentColor?: string;
  revealMessage?: string;
}

const drumrollPopupDelay = 1400;
const drumrollDuration = 3300;

export default function QuizSlide({
  question,
  options,
  accentColor = '#ffd369',
  revealMessage = 'The real MVP of our sweet talk was...'
}: QuizSlideProps) {
  const [stage, setStage] = useState<QuizStage>('question');
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [showResultPopup, setShowResultPopup] = useState(false);

  const selectedOption = useMemo(
    () => options.find(option => option.id === selectedOptionId) ?? null,
    [options, selectedOptionId]
  );
  const correctOption = useMemo(() => options.find(option => option.isCorrect) ?? null, [options]);
  const resultStatus: ResultStatus | null = selectedOption ? (selectedOption.isCorrect ? 'correct' : 'incorrect') : null;

  useEffect(() => {
    if (stage !== 'drumroll') {
      setShowResultPopup(false);
      return;
    }

    const popupTimer = window.setTimeout(() => setShowResultPopup(true), drumrollPopupDelay);
    const revealTimer = window.setTimeout(() => setStage('reveal'), drumrollDuration);

    return () => {
      window.clearTimeout(popupTimer);
      window.clearTimeout(revealTimer);
    };
  }, [stage]);

  const handleOptionSelect = (optionId: string) => {
    if (stage !== 'question' || selectedOptionId) {
      return;
    }
    setSelectedOptionId(optionId);
    setStage('drumroll');
  };

  const preventNavigation = (event: React.MouseEvent) => {
    if (stage !== 'reveal') {
      event.stopPropagation();
    }
  };

  return (
    <div
      onClick={preventNavigation}
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '2rem',
        gap: '2rem'
      }}
    >
      <AnimatePresence mode="wait">
        {stage === 'question' && (
          <motion.div
            key="quiz-question"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: '2rem'
            }}
          >
            <motion.h2
              layout
              style={{
                fontSize: '2rem',
                fontWeight: 800,
                lineHeight: 1.2,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {question}
            </motion.h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '1rem'
              }}
            >
              {options.map(option => (
                <OptionCard
                  key={option.id}
                  option={option}
                  accentColor={accentColor}
                  disabled={stage !== 'question' || Boolean(selectedOptionId)}
                  onSelect={handleOptionSelect}
                />
              ))}
            </div>
          </motion.div>
        )}

        {stage === 'drumroll' && (
          <motion.div
            key="quiz-drumroll"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '2rem'
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: [1, 1.08, 1], rotate: [0, 1.5, -1.5, 0] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                fontSize: '2.5rem',
                fontWeight: 900,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                textAlign: 'center'
              }}
            >
              Your Answer Isss 🥁
            </motion.div>

            <AnimatePresence>
              {showResultPopup && resultStatus ? (
                <ResultPopup
                  key="result-popup"
                  status={resultStatus}
                  message={resultStatus === 'correct' ? 'Correct' : 'Incorrect'}
                  details={selectedOption?.content.kind === 'text' ? selectedOption.content.value : undefined}
                />
              ) : null}
            </AnimatePresence>
          </motion.div>
        )}

        {stage === 'reveal' && correctOption && (
          <motion.div
            key="quiz-reveal"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}
          >
            <motion.h2
              layout
              style={{
                fontSize: '1.75rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              {revealMessage}
            </motion.h2>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: '1rem'
              }}
            >
              {options.map(option => {
                const isCorrectOption = option.id === correctOption.id;
                return (
                  <OptionCard
                    key={option.id}
                    option={option}
                    accentColor={accentColor}
                    disabled
                    highlight={isCorrectOption ? 'correct' : 'default'}
                  />
                );
              })}
            </div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              style={{ textAlign: 'center', fontSize: '1rem', color: 'rgba(255,255,255,0.8)' }}
            >
              Tap right to keep unwrapping the story.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface OptionCardProps {
  option: QuizOption;
  accentColor: string;
  disabled?: boolean;
  highlight?: 'correct' | 'default';
  onSelect?: (id: string) => void;
}

function OptionCard({ option, accentColor, disabled = false, highlight = 'default', onSelect }: OptionCardProps) {
  const isDisabled = disabled || !onSelect;
  const isImageOption = option.content.kind === 'image';
  const handleClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (isDisabled) return;
    onSelect?.(option.id);
  };

  const borderColor = highlight === 'correct' ? accentColor : 'rgba(255,255,255,0.35)';
  const glow = highlight === 'correct' ? `0 0 25px ${accentColor}` : 'none';
  const optionFontSize = isImageOption ? '0.95rem' : '0.9rem';
  // for image options we remove padding and let the image fill the card
  const optionPadding = isImageOption ? '0' : '1rem';
  const optionMinHeight = isImageOption ? '140px' : '105px';

  return (
    <motion.button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      whileHover={isDisabled ? undefined : { y: -6, scale: 1.02 }}
      whileTap={isDisabled ? undefined : { scale: 0.98 }}
      style={{
        border: `2px solid ${borderColor}`,
        boxShadow: glow,
        borderRadius: '1.25rem',
        background: 'rgba(0,0,0,0.25)',
        padding: optionPadding,
        minHeight: optionMinHeight,
        maxHeight: isImageOption ? '220px' : undefined,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'stretch', // stretch so inner wrapper fills width
        justifyContent: 'center',
        color: '#fff',
        fontSize: optionFontSize,
        fontWeight: 600,
        textAlign: 'center',
        cursor: isDisabled ? 'default' : 'pointer',
        transition: 'background 0.3s ease, border-color 0.3s ease',
        backdropFilter: 'blur(4px)',
        overflow: 'hidden' // keep rounded corners
      }}
    >
      {option.content.kind === 'text' ? (
        <span style={{ display: 'block', lineHeight: 1.3 }}>{option.content.value}</span>
      ) : (
        // wrapper ensures proper centering / clipping / rounded corners
        <div
          style={{
            width: '100%',
            height: '100%',
            minHeight: optionMinHeight,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            borderRadius: '0.9rem' // slightly smaller so border stays visible
          }}
        >
          <img
            src={option.content.src}
            alt={option.content.alt}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block',
              // ensure the image covers the box on narrow/aspect changes
              minWidth: '100%',
              minHeight: '100%'
            }}
          />
        </div>
      )}
    </motion.button>
  );
}
