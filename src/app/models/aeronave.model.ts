export interface Aeronave {
    hex: string;
    flight?: string;
    r?:string;
    t?:string;
    alt_baro?: number | 'ground';
    gs?: number;
    track?: number;
    baro_rate?: number;
    squawk?: string;
    emergency? : string;
    lat?: number;
    lon?: number;
    dst?: number;    
    dir?: number;
  }

