
export interface BoardCreateInput {
    name: string;
    description: string;
}


export interface BoardUpdateInput {
    name?: string;
    description?: string;
}


export interface BoardOutput {
    id: string;
    name: string;
    description: string;
    createdAt: string; 
}