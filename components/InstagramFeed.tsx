
import React from 'react';
import type { InstagramPost } from '../types';
import { HeartIcon, InstagramIcon, MessageCircleIcon } from './IconComponents';

const PostCard: React.FC<{ post: InstagramPost }> = ({ post }) => (
    <a
        href={post.permalink}
        target="_blank"
        rel="noopener noreferrer"
        className="block aspect-square relative group overflow-hidden rounded-lg"
    >
        <img
            src={post.imageUrl}
            alt={post.alt}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white">
            <InstagramIcon className="w-10 h-10 mb-2" />
            <div className="flex items-center space-x-4">
                <div className="flex items-center">
                    <HeartIcon className="w-5 h-5 mr-1" />
                    <span>{post.likes}</span>
                </div>
                <div className="flex items-center">
                    <MessageCircleIcon className="w-5 h-5 mr-1" />
                    <span>{post.comments}</span>
                </div>
            </div>
        </div>
    </a>
);

const InstagramFeed: React.FC = () => {
    const posts: InstagramPost[] = [
        {
            id: '1',
            imageUrl: 'https://images.unsplash.com/photo-1527419999638-c58002a2a043?q=80&w=1770&auto=format&fit=crop',
            alt: 'Close-up das mãos de uma criança montando um quebra-cabeças colorido.',
            likes: 134,
            comments: 12,
            permalink: 'https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=='
        },
        {
            id: '2',
            imageUrl: 'https://images.unsplash.com/photo-1519327232521-1ea2c736d34d?q=80&w=1674&auto=format&fit=crop',
            alt: 'Blocos de madeira coloridos usados em atividades de desenvolvimento motor.',
            likes: 152,
            comments: 18,
            permalink: 'https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=='
        },
        {
            id: '3',
            imageUrl: 'https://images.unsplash.com/photo-1517623990-3663156938a1?q=80&w=1887&auto=format&fit=crop',
            alt: 'Criança engajada em uma brincadeira sensorial com areia cinética.',
            likes: 189,
            comments: 25,
            permalink: 'https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=='
        },
        {
            id: '4',
            imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=1770&auto=format&fit=crop',
            alt: 'Terapeuta em uma sessão, mostrando o planejamento e o cuidado profissional.',
            likes: 112,
            comments: 9,
            permalink: 'https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=='
        },
        {
            id: '5',
            imageUrl: 'https://images.unsplash.com/photo-1488648100383-73c3b0a7a052?q=80&w=1770&auto=format&fit=crop',
            alt: 'Momento de alegria: criança sorrindo durante uma atividade terapêutica.',
            likes: 205,
            comments: 31,
            permalink: 'https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=='
        },
        {
            id: '6',
            imageUrl: 'https://images.unsplash.com/photo-1512290923902-8a9f31c236d5?q=80&w=1770&auto=format&fit=crop',
            alt: 'Materiais terapêuticos coloridos e organizados, prontos para a próxima sessão.',
            likes: 98,
            comments: 7,
            permalink: 'https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=='
        },
    ];

    return (
        <section id="instagram" className="py-20 bg-white">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold text-primary-dark">Siga-nos no Instagram</h2>
                    <p className="text-lg text-dark/80 mt-2">Acompanhe nosso dia a dia, dicas e novidades.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                    {posts.map(post => (
                        <PostCard key={post.id} post={post} />
                    ))}
                </div>
                <div className="text-center mt-12">
                    <a
                        href="https://www.instagram.com/aba_institutosaojoaquim?igsh=MWdzdm01aXdnZmxzbg=="
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 inline-flex items-center"
                    >
                        <InstagramIcon className="w-5 h-5 mr-2" />
                        Siga @aba_institutosaojoaquim
                    </a>
                </div>
            </div>
        </section>
    );
};

export default InstagramFeed;