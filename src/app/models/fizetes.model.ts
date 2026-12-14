export interface Fizetes {
    id : number;
    payment_method : string;
    amount : number;
    payment_date : Date;
}

export interface FizetesPayload {
    payment_method : string;
    amount : number;
    payment_date : Date;
}