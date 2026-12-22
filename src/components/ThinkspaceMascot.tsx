import React from 'react';
import { motion } from 'motion/react';

export type MascotMood = 'happy' | 'curious' | 'celebrate' | 'spark' | 'crown';

interface ThinkspaceMascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
  label?: string;
}

/**
 * Pip — Thinkspace's original botanical-sprout & idea-spark companion.
 * Clean rounded vector linework designed to look playful yet refined
 * in both daylight and deep forest-green studio modes.
 */
export const ThinkspaceMascot: React.FC<ThinkspaceMascotProps> = ({
  mood = 'happy',
  size = 76,
  className = '',
  label,
}) => {
  const isCelebrate = mood === 'celebrate';
  const isCurious = mood === 'curious';
  const isCrown = mood === 'crown';
  const isSpark = mood === 'spark';

  return (
    <motion.div
      initial={{ scale: 0.94, opacity: 0 }}
      animate={{
        scale: 1,
        opacity: 1,
        y: isCelebrate ? [0, -5, 0] : [0, -2, 0],
      }}
      transition={{
        scale: { duration: 0.22 },
        opacity: { duration: 0.22 },
        y: {
          duration: isCelebrate ? 1.1 : 3.4,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
      className={`inline-flex flex-col items-center select-none ${className}`}
      aria-hidden={!label}
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={label ? 'img' : undefined}
        aria-label={label}
      >
        {/* Ground shadow */}
        <ellipse cx="60" cy="108" rx="28" ry="5" fill="#0B152B" fillOpacity="0.28" />

        {/* Celebratory confetti stars */}
        {isCelebrate && (
          <g>
            <path d="M18 32l2.5 5 5.5.8-4 3.9.9 5.5-4.9-2.6-4.9 2.6.9-5.5-4-3.9 5.5-.8L18 32z" fill="#F472B6" />
            <circle cx="101" cy="34" r="3.5" fill="#60A5FA" />
            <circle cx="96" cy="20" r="2.2" fill="#F9A8D4" />
            <path d="M24 18l1.6 3.2 3.5.5-2.5 2.5.6 3.5-3.2-1.7-3.2 1.7.6-3.5-2.5-2.5 3.5-.5L24 18z" fill="#FBCFE8" />
          </g>
        )}

        {/* Crown */}
        {isCrown && (
          <g transform="translate(38, 4) rotate(-4 22 14)">
            <path
              d="M6 22L2 8l11 7 9-11 9 11 11-7-4 14H6z"
              fill="#F472B6"
              stroke="#0B152B"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <circle cx="22" cy="4" r="2.5" fill="#FBCFE8" />
            <circle cx="4" cy="8" r="2" fill="#FBCFE8" />
            <circle cx="40" cy="8" r="2" fill="#FBCFE8" />
          </g>
        )}

        {/* Sprout stem & dual leaves */}
        {!isCrown && (
          <g>
            <path
              d="M60 34C60 22 60 18 60 14"
              stroke="#0F172A"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M60 20C52 10 38 11 36 20C43 24 53 24 60 20Z"
              fill="#F472B6"
              stroke="#0F172A"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M60 18C68 8 83 9 84 18C77 23 67 22 60 18Z"
              fill="#F9A8D4"
              stroke="#0F172A"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            {/* Idea glow bulb tip for spark mood */}
            {isSpark && (
              <circle cx="60" cy="11" r="6" fill="#FBCFE8" stroke="#0F172A" strokeWidth="2.5" />
            )}
          </g>
        )}

        {/* Left & Right Little Arms */}
        {isCelebrate ? (
          <>
            <path
              d="M30 67C20 57 17 48 21 43"
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M90 67C100 57 103 48 99 43"
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </>
        ) : isSpark ? (
          <>
            <path
              d="M30 70C22 72 19 78 22 83"
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            {/* Holding pink spark pencil */}
            <path
              d="M90 68C99 63 104 56 101 49"
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M96 42l10-8 4 4-10 10-5 1 1-7z"
              fill="#F472B6"
              stroke="#0F172A"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </>
        ) : (
          <>
            <path
              d="M30 71C22 74 20 80 24 85"
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d={isCurious ? 'M90 69C98 64 100 56 95 52' : 'M90 71C98 74 100 80 96 85'}
              stroke="#0F172A"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
          </>
        )}

        {/* Little Feet */}
        <path
          d="M47 98v7M73 98v7"
          stroke="#0F172A"
          strokeWidth="4.5"
          strokeLinecap="round"
        />

        {/* Chubby Rounded Character Body */}
        <g transform={isCurious ? 'rotate(-3 60 66)' : undefined}>
          <rect
            x="28"
            y="32"
            width="64"
            height="68"
            rx="32"
            fill="#EC4899"
            stroke="#0F172A"
            strokeWidth="3.5"
          />
          {/* Soft belly highlight */}
          <ellipse cx="60" cy="76" rx="22" ry="18" fill="#FBCFE8" fillOpacity="0.9" />
          {/* Top gloss */}
          <path
            d="M42 42c4-3 10-4 15-3"
            stroke="#FDF2F8"
            strokeWidth="3"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />

          {/* Face Plate */}
          {/* Eyes */}
          {isCelebrate ? (
            <>
              <path
                d="M44 56c2-3.5 6-3.5 8 0"
                stroke="#0F172A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M68 56c2-3.5 6-3.5 8 0"
                stroke="#0F172A"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <circle cx="48" cy="56" r="4.5" fill="#0B152B" />
              <circle cx="46.6" cy="54.3" r="1.6" fill="#FFFFFF" />
              <circle cx="72" cy="56" r="4.5" fill="#0B152B" />
              <circle cx="70.6" cy="54.3" r="1.6" fill="#FFFFFF" />
            </>
          )}

          {/* Curious raised eyebrow */}
          {isCurious && (
            <path
              d="M67 48c3-2 7-2 10 0"
              stroke="#0B152B"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          )}

          {/* Rosy cheeks */}
          <ellipse cx="40" cy="63" rx="4.2" ry="2.6" fill="#BE185D" fillOpacity="0.4" />
          <ellipse cx="80" cy="63" rx="4.2" ry="2.6" fill="#BE185D" fillOpacity="0.4" />

          {/* Mouth */}
          {isCurious ? (
            <circle cx="62" cy="64" r="3" fill="#0B152B" />
          ) : isCelebrate ? (
            <path
              d="M52 62c2.5 6 13.5 6 16 0z"
              fill="#0B152B"
              stroke="#0B152B"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          ) : (
            <path
              d="M53 63c2.5 3.5 11.5 3.5 14 0"
              stroke="#0B152B"
              strokeWidth="3"
              strokeLinecap="round"
            />
          )}
        </g>
      </svg>
    </motion.div>
  );
};
