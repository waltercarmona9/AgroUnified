import React from 'react';

// --- Shared Types ---
export interface ViewState {
    type: string;
    payload?: any;
}

// --- Ecommerce Types ---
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
    content: React.ReactNode;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
    timestamp: number;
}

export enum EcommerceLoadingState {
    IDLE = 'IDLE',
    LOADING = 'LOADING',
    ERROR = 'ERROR',
    SUCCESS = 'SUCCESS'
}

// --- Intelligence Types ---
export interface SoilData {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    temperature: number;
    humidity: number;
    rainfall: number;
    ph: number;
    plantedCrop: string;
    location: string;
    month: string;
    season: string;
}

export interface CropPrediction {
    recommendedCrop: string;
    confidence: number;
    yieldPrediction: string;
    productionAdvice: string[];
    pesticideAdvice: string;
    marketingStrategy: string;
    marketTrend: 'Up' | 'Down' | 'Stable';
}

export enum AnalyticsViewState {
    INPUT = 'INPUT',
    LOADING = 'LOADING',
    RESULT = 'RESULT',
    ERROR = 'ERROR',
    SOIL_DETAILS = 'SOIL_DETAILS',
    CROP_DETAILS = 'CROP_DETAILS',
    MARKET_DETAILS = 'MARKET_DETAILS',
}

// --- Prompt Types ---
export enum Sender {
    User = 'user',
    Bot = 'bot'
}

export interface Attachment {
    mimeType: string;
    data: string; // base64
}

export interface Source {
    title: string;
    uri: string;
}

export interface Message {
    id: string;
    text: string;
    sender: Sender;
    timestamp: Date;
    attachment?: Attachment;
    sources?: Source[];
    isError?: boolean;
}

export interface ChatState {
    messages: Message[];
    isLoading: boolean;
}
