import React from 'react';

export interface Service {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  relation: string;
}

export interface TeamMember {
  imageUrl: string;
  name: string;
  role: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface MethodStep {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface BlogPost {
  imageUrl: string;
  category: string;
  title: string;
  excerpt: string;
  content: string; // Conteúdo completo do artigo
  author: string;
  publishedDate: string;
}

export interface ValueItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface SpaceImage {
  src: string;
  alt: string;
}

export interface InstagramPost {
  id: string;
  imageUrl: string;
  alt: string;
  likes: number;
  comments: number;
  permalink: string;
}