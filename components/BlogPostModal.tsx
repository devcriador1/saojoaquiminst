import React, { useEffect, useRef } from 'react';
import type { BlogPost } from '../types';
import { CloseIcon } from './IconComponents';

interface BlogPostModalProps {
  post: BlogPost;
  onClose: () => void;
}

const BlogPostModal: React.FC<BlogPostModalProps> = ({ post, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Close modal on backdrop click
  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (modalRef.current && event.target === modalRef.current) {
      onClose();
    }
  };

  return (
    <div
      ref={modalRef}
      onClick={handleBackdropClick}
      className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center p-4 transition-opacity duration-300 animate-fadeIn"
      style={{ animation: 'fadeIn 0.3s ease-out' }}
    >
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .modal-content-scrollbar::-webkit-scrollbar {
          width: 8px;
        }
        .modal-content-scrollbar::-webkit-scrollbar-track {
          background: #fdfaf8; /* bg-light */
          border-radius: 10px;
        }
        .modal-content-scrollbar::-webkit-scrollbar-thumb {
          background: #a98b80; /* bg-primary-light */
          border-radius: 10px;
        }
        .modal-content-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #855d51; /* bg-primary */
        }
      `}</style>
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-4xl h-[90vh] flex flex-col relative overflow-hidden">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-dark/60 hover:text-dark transition-colors z-20"
          aria-label="Fechar artigo"
        >
          <CloseIcon className="w-8 h-8" />
        </button>

        <div className="w-full h-48 md:h-64 overflow-hidden">
            <img src={post.imageUrl} alt={post.title} className="w-full h-full object-cover" />
        </div>

        <div className="flex-grow p-6 md:p-10 overflow-y-auto modal-content-scrollbar">
          <p className="text-sm font-semibold text-primary mb-2">{post.category}</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary-dark mb-4">{post.title}</h2>
          <div className="text-sm text-dark/60 mb-6 border-b pb-4">
            <span>Por <strong>{post.author}</strong></span> | 
            <span> Publicado em {post.publishedDate}</span>
          </div>
          <div
            className="prose max-w-none text-dark/90 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: post.content }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostModal;