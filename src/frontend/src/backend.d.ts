import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Announcement {
    id: string;
    title: string;
    date: Time;
    hasImage: boolean;
    excerpt: string;
    category: string;
}
export type Time = bigint;
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface backendInterface {
    getAllAnnouncements(): Promise<Array<Announcement>>;
    getAllContactSubmissions(): Promise<Array<ContactSubmission>>;
    getAnnouncementById(id: string): Promise<Announcement>;
    getAnnouncementsByCategory(category: string): Promise<Array<Announcement>>;
    submitContactForm(name: string, email: string, phone: string, message: string): Promise<void>;
}
