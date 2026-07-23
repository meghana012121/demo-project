import React, { useState, useEffect } from 'react';

export const TypingAnimation = ({
  words = [
    'Computer Science Student',
    'Full-Stack Developer',
    'React 19 & Node.js Engineer',
    'Competitive Programmer',
  ],
  typingSpeed = 100,
  deletingSpeed = 50,
  delayBetweenWords = 2000,
  className = '',
}) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [text, setText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex % words.length];

    const timer = setTimeout(
      () => {
        if (!isDeleting) {
          setText(currentWord.substring(0, text.length + 1));
          if (text === currentWord) {
            setTimeout(() => setIsDeleting(true), delayBetweenWords);
          }
        } else {
          setText(currentWord.substring(0, text.length - 1));
          if (text === '') {
            setIsDeleting(false);
            setWordIndex((prev) => prev + 1);
          }
        }
      },
      isDeleting ? deletingSpeed : typingSpeed
    );

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIndex, words, typingSpeed, deletingSpeed, delayBetweenWords]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span>{text}</span>
      <span className="animate-pulse ml-1 text-[var(--accent-primary)] font-bold">|</span>
    </span>
  );
};
