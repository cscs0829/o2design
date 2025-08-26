'use client';

import FAQSection from '@/components/FAQSection';
import PortFolioSection from '@/components/PortFolioSection';
import TypingText from '@/components/ui/TypingText';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

import '../../../styles/main.css';

export default function Main() {
  const [typingFinished, setTypingFinished] = useState<boolean[]>(
    new Array(3).fill(false)
  );

  const scrollSectionRef = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          const index = Number(entry.target.getAttribute('data-index'));
          if (entry.isIntersecting) {
            setActiveIndex(index);

            setTypingFinished(prev => {
              const updated = [...prev];
              updated[index] = false;
              return updated;
            });
          }
        });
      },
      {
        threshold: 0.6,
      }
    );

    scrollSectionRef.current.forEach(ref => {
      if (ref) observer.observe(ref);
    });

    return () => {
      scrollSectionRef.current.forEach(ref => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, []);

  const mainContents = [
    {
      title: '첫인상을 디자인합니다',
      paragraph_first: '단순한 정보 전달을 넘어,',
      paragraph_second: '당신의 가치를 높이는 디자인을 만듭니다.',
      paragraph_third: '기억에 남는 특별한 명함을 경험하세요.',
    },
    {
      title: '당신만의 특별함을 담아',
      paragraph_first: '고급스러운 재질과 섬세한 후가공,',
      paragraph_second: '작은 디테일이 큰 차이를 만듭니다.',
      paragraph_third: '세상에 단 하나뿐인 당신의 명함을 만들어보세요.',
    },
    {
      title: '브랜딩의 시작, 명함',
      paragraph_first: '명함은 당신의 비즈니스를 대표하는 얼굴입니다.',
      paragraph_second: '일관된 브랜딩으로 신뢰를 더하세요.',
      paragraph_third: '당신의 성공적인 비즈니스를 응원합니다.',
    },
  ];

  const ServiceSection = dynamic(
    () => import('../../../components/ServiceSection'),
    {
      ssr: false,
    }
  );

  return (
    <div className="overflow-x-hidden">
      <div className="container">
        <div className="relative">
          {mainContents.map((contents, i) => (
            <div
              key={i}
              data-index={i}
              ref={el => void (scrollSectionRef.current[i] = el)}
              className="min-h-[100vh] flex"
            >
              {activeIndex === i && (
                <motion.div
                  className="scroll-section"
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                  <TypingText
                    text={contents.title}
                    onTypingEnd={() => {
                      setTypingFinished(prev => {
                        const updated = [...prev];
                        updated[i] = true;
                        return updated;
                      });
                    }}
                  />
                  {typingFinished[i] && (
                    <div className="scroll-section-description-container">
                      <motion.p
                        className="scroll-section-description"
                        initial={{
                          clipPath: 'inset(100% 0% 0% 0%)',
                          opacity: 0,
                          y: 2,
                        }}
                        animate={{
                          clipPath: 'inset(0% 0% 0% 0%)',
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{ duration: 1.8, ease: 'easeOut' }}
                      >
                        {contents.paragraph_first}
                      </motion.p>
                      <motion.p
                        className="scroll-section-description-other"
                        initial={{
                          clipPath: 'inset(100% 0% 0% 0%)',
                          opacity: 0,
                          y: 2,
                        }}
                        animate={{
                          clipPath: 'inset(0% 0% 0% 0%)',
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{ duration: 1.8, ease: 'easeOut' }}
                      >
                        {contents.paragraph_second}
                      </motion.p>
                      <motion.p
                        className="scroll-section-description"
                        initial={{
                          clipPath: 'inset(100% 0% 0% 0%)',
                          opacity: 0,
                          y: 2,
                        }}
                        animate={{
                          clipPath: 'inset(0% 0% 0% 0%)',
                          opacity: 1,
                          y: 0,
                        }}
                        transition={{ duration: 1.8, ease: 'easeOut' }}
                      >
                        {contents.paragraph_third}
                      </motion.p>
                    </div>
                  )}
                  <div className="scroll-dots">
                    <div
                      className={`scroll-dot ${activeIndex === 0 ? 'bg-black' : 'bg-white'}`}
                    ></div>
                    <div
                      className={`scroll-dot ${activeIndex === 1 ? 'bg-black' : 'bg-white'}`}
                    ></div>
                    <div
                      className={`scroll-dot ${activeIndex === 2 ? 'bg-black' : 'bg-white'}`}
                    ></div>
                  </div>
                </motion.div>
              )}
            </div>
          ))}
        </div>
        <ServiceSection />
        <PortFolioSection />
        <FAQSection />
      </div>
    </div>
  );
}
