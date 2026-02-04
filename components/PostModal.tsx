'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Post } from '@/lib/types';

interface PostModalProps {
  post: Post | null;
  onClose: () => void;
}

export default function PostModal({ post, onClose }: PostModalProps) {
  if (!post) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
              {post.author[0]}
            </div>
            <div>
              <h3 className="font-bold text-lg text-gray-900">{post.author}</h3>
              <p className="text-sm text-gray-500">
                {new Date(post.timestamp).toLocaleString('ko-KR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit',
                })}
              </p>
            </div>
          </div>

          <div className="mb-4">
            <p className="text-gray-800 text-base leading-relaxed whitespace-pre-wrap">
              {post.content}
            </p>
          </div>

          <div className="flex items-center gap-4 text-sm text-gray-600 pb-4 border-b">
            <span className="flex items-center gap-1">
              📍 위치: {post.latitude.toFixed(4)}, {post.longitude.toFixed(4)}
            </span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <button className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
              ❤️ 좋아요 {post.likes || 0}
            </button>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              닫기
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
