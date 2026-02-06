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
    attachment?: Attachment; // Image sent by user or returned by bot
    sources?: Source[]; // Google Search sources
    isError?: boolean;
}

export interface ChatState {
    messages: Message[];
    isLoading: boolean;
}
