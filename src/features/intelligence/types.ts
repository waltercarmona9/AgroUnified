export interface SoilData {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    temperature: number;
    humidity: number;
    rainfall: number;
    ph: number;
    plantedCrop: string;
    location: string; // New: Geographic location
    month: string;    // New: Month for analysis
    season: string;   // New: Climate season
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

export enum ViewState {
    INPUT = 'INPUT',
    LOADING = 'LOADING',
    RESULT = 'RESULT',
    ERROR = 'ERROR',
    // New Pages
    SOIL_DETAILS = 'SOIL_DETAILS',
    CROP_DETAILS = 'CROP_DETAILS',
    MARKET_DETAILS = 'MARKET_DETAILS',
}
