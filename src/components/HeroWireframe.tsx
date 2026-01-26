import React from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'motion/react';
import { useState, useEffect, useRef } from 'react';
import { FileText, Github, Linkedin, Mail, ArrowRight, Code, Sparkles, Zap } from 'lucide-react';
import { Antigravity } from './Antigravity';


export function HeroWireframe() {
  const [displayedText, setDisplayedText] = useState('');
  const fullText = 'SRI BALAJI';
  const containerRef = useRef<HTMLDivElement>(null);

  // Mouse position for 3D effects
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [-300, 300], [10, -10]);
  const rotateY = useTransform(mouseX, [-300, 300], [-10, 10]);

  const springConfig = { damping: 20, stiffness: 100 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const roles = [
    { text: 'Web Developer', icon: Code },
    { text: 'Data Analyst', icon: Sparkles },
    { text: 'UI/UX Designer', icon: Zap },
  ];

  // Floating 3D cards data
  const floatingCards = [
    { id: 1, x: '10%', y: '20%', delay: 0, duration: 4 },
    { id: 2, x: '85%', y: '15%', delay: 1, duration: 5 },
    { id: 3, x: '15%', y: '75%', delay: 2, duration: 4.5 },
    { id: 4, x: '80%', y: '70%', delay: 1.5, duration: 5.5 },
  ];

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center px-6 py-24 pt-32 relative overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #0F0F0F 0%, #1a0a12 50%, #0F0F0F 100%)',
      }}
    >
      {/* Animated gradient background */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 bg-gradient-to-br from-[#9d003d]/20 via-[#51001f]/10 to-[#4c001d]/20" />
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-[#840033]/30 rounded-full blur-[120px]"
          animate={{
            y: [0, 100, 0],
            x: [0, 50, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#6b0029]/30 rounded-full blur-[120px]"
          animate={{
            y: [0, -100, 0],
            x: [0, -50, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Antigravity floating elements */}
      <Antigravity elementCount={20} className="opacity-60" />

      {/* Floating 3D glassmorphism cards */}
      {floatingCards.map((card) => (
        <motion.div
          key={card.id}
          className="absolute w-20 h-20 backdrop-blur-md bg-white/5 border border-white/10 rounded-lg"
          style={{
            left: card.x,
            top: card.y,
          }}
          animate={{
            y: [0, -20, 0],
            rotateZ: [0, 180, 360],
          }}
          transition={{
            duration: card.duration,
            repeat: Infinity,
            delay: card.delay,
            ease: "easeInOut",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#9d003d]/20 to-[#51001f]/20 rounded-lg" />
        </motion.div>
      ))}

      <div className="max-w-7xl mx-auto w-full relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left - Text Content */}
          <div className="lg:col-span-7 space-y-8">
            {/* Glassmorphism card wrapper */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="backdrop-blur-xl bg-white/5 border border-white/10 p-8 lg:p-10 rounded-2xl"
              style={{
                boxShadow: '0 8px 32px 0 rgba(157, 0, 61, 0.15)',
              }}
            >
              {/* Greeting */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <p className="font-code text-xs text-[#9d003d] mb-2 tracking-widest">HELLO, I'M</p>
                <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-headline font-bold text-white mb-6">
                  {displayedText}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
                    className="text-[#9d003d]"
                  >
                    |
                  </motion.span>
                </h1>
              </motion.div>

              {/* Roles - Glass cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="space-y-3 mb-6"
              >
                {roles.map((role, index) => (
                  <motion.div
                    key={role.text}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                    whileHover={{ x: 10, scale: 1.02 }}
                    className="backdrop-blur-md bg-white/5 border border-white/10 px-5 py-3 rounded-lg flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#9d003d] to-[#51001f] flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                      <role.icon className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-base text-white/90 font-medium group-hover:text-white transition-colors duration-300">
                      {role.text}
                    </span>
                  </motion.div>
                ))}
              </motion.div>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9 }}
                className="text-sm text-white/70 leading-relaxed mb-8"
              >
                Passionate about creating exceptional digital experiences with clean code and innovative solutions.
                Specialized in modern web technologies and data-driven development.
              </motion.p>


            </motion.div>


          </div>

          {/* Right - 3D Profile Image */}
          <div
            ref={containerRef}
            className="lg:col-span-5"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              style={{
                perspective: 1000,
              }}
            >
              <motion.div
                className="relative"
                style={{
                  rotateX: rotateXSpring,
                  rotateY: rotateYSpring,
                  transformStyle: 'preserve-3d',
                }}
              >
                {/* 3D Glass Card Container */}
                <div
                  className="relative w-full max-w-md mx-auto"
                  style={{
                    transform: 'translateZ(50px)',
                  }}
                >
                  {/* Main glassmorphism frame */}
                  <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl p-4 relative overflow-hidden">
                    {/* Inner glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#9d003d]/20 via-transparent to-[#51001f]/20 rounded-3xl" />

                    {/* Image container */}
                    <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gradient-to-br from-[#9d003d]/20 to-[#51001f]/20">
                      <motion.img
                        src="/images/hero.png.png"
                        alt="Sri Balaji"
                        className="w-full h-full object-cover object-center"
                        whileHover={{ scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                        style={{
                          filter: 'brightness(1.1) contrast(1.05)',
                        }}
                        onError={(e) => {
                          console.error('Hero image failed to load from /images/hero.png');
                          const target = e.target as HTMLImageElement;
                          target.style.display = 'none';
                        }}
                        onLoad={() => {
                          console.log('Hero image loaded successfully');
                        }}
                      />

                      {/* Gradient overlays */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent opacity-50" />
                      <div className="absolute inset-0 bg-gradient-to-br from-[#9d003d]/10 via-transparent to-[#51001f]/10" />
                    </div>

                    {/* Info badge - glassmorphism */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: 1.2 }}
                      className="absolute bottom-8 left-8 right-8 backdrop-blur-xl bg-white/10 border border-white/20 rounded-xl p-4"
                    >
                      <p className="text-white font-medium text-sm mb-1">Frontend Developer</p>
                      <p className="text-white/60 text-xs font-code">Available for opportunities</p>
                    </motion.div>
                  </div>

                  {/* 3D Floating decorative elements */}
                  <motion.div
                    className="absolute -top-6 -right-6 w-24 h-24 backdrop-blur-lg bg-gradient-to-br from-[#9d003d]/30 to-[#840033]/30 border border-white/20 rounded-2xl"
                    style={{
                      transform: 'translateZ(80px)',
                    }}
                    animate={{
                      rotate: 360,
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />



                  {/* Glow effect */}
                  <div
                    className="absolute -inset-8 bg-gradient-to-br from-[#9d003d]/30 to-[#51001f]/30 blur-3xl -z-10 opacity-60"
                    style={{
                      transform: 'translateZ(0px)',
                    }}
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator - Glassmorphism */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-4 py-2 flex flex-col items-center gap-2"
        >
          <span className="font-code text-xs text-white/70">SCROLL</span>
          <div className="w-[2px] h-8 bg-gradient-to-b from-[#9d003d] to-transparent rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}