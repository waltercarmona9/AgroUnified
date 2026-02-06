/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';

export interface Review {
    id: string;
    productId: string;
    userName: string;
    rating: number;
    comment: string;
    date: string;
}

export interface Product {
    id: string;
    name: string;
    tagline: string;
    description: string;
    longDescription?: string;
    price: number;
    category: 'Sementes' | 'Insumos' | 'Tecnologia' | 'Máquinas';
    imageUrl: string;
    gallery?: string[];
    features: string[];
}

export interface JournalArticle {
    id: number;
    title: string;
    date: string;
    excerpt: string;
    image: string;
    content: React.ReactNode; // Allowing JSX for rich formatting/poems
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    timestamp: number;
}

export enum LoadingState {
    IDLE = 'IDLE',
    LOADING = 'LOADING',
    ERROR = 'ERROR',
    SUCCESS = 'SUCCESS'
}

export type ViewState =
    | { type: 'home' }
    | { type: 'product', product: Product }
    | { type: 'journal', article: JournalArticle }
    | { type: 'checkout' };
