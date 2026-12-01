
export interface DashboardStats {
    posts: number;
    likes: number;
    reposts: number;
}

export interface Post {
    _id: string;
    text?: string;
    like_count?: number;
    repost_count?: number;
    created_at?: string;
}

export interface ActivityPerMinute {
    _id: string;
    posts: number;
    likes: number;
    reposts: number;
    total_activity: number;
}

export interface TrendingKeyword {
    keyword: string;
    start: string;
    end: string;
    post_count: number;
}

export interface TrendingHashtag {
    hashtag: string;
    start: string;
    end: string;
    post_count: number;
}

export interface DocumentCounts {
    posts: number;
    dashboard: number;
    hashtags: number;
    keywords: number;
    activity: number;
}

export interface UnsyncedRows {
    posts: number;
    likes: number;
    reposts: number;
}
