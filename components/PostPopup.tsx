'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Post } from '@/lib/types';

interface PostPopupProps {
  post: Post;
  onClick: () => void;
  style?: React.CSSProperties;
}

export default function PostPopup({ post, onClick, style }: PostPopupProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          y: [0, -10, 0],
        }}
        exit={{ scale: 0, opacity: 0 }}
        transition={{
          duration: 0.5,
          y: {
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut"
          }
        }}
        className="absolute z-10 cursor-pointer"
        style={style}
        onClick={onClick}
      >
        <div className="bg-white rounded-lg shadow-lg p-3 max-w-[200px] border-2 border-blue-400 hover:border-blue-600 transition-colors">
          <div className="flex items-start gap-2">
            <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
              {post.author[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-gray-800 truncate">{post.author}</p>
              <p className="text-xs text-gray-600 line-clamp-2 mt-1">{post.content}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-gray-400">❤️ {post.likes || 0}</span>
                <span className="text-xs text-gray-400">
                  {new Date(post.timestamp).toLocaleDateString('ko-KR', {
                    month: 'short',
                    day: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
