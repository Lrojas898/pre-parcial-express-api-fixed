// interfaces/thread.types.ts
export interface ThreadCreateInput {
    title: string;
    content: string;
}

export interface ThreadCreateInputPostman {
    title: string;
    content: string;
    boardId: string;
}

export interface ThreadUpdateInput {
    title?: string;
    content?: string;
}

export interface ReplyCreateInput {
    message: string;
    threadId: string,
}


export interface ReplyOutput {
    id?: string;
    message: string;
    createdAt: string; 
}

export interface ThreadOutput {
    id: string;
    title: string;
    content: string;
    createdAt: string;
    boardId: string;
    replies: ReplyOutput[];
}