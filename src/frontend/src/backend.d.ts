import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SurveyResponse {
    reasonForCleanliness: string;
    submittedAt: bigint;
    whoIsResponsible: string;
    email: string;
    isCivicSenseImportant: string;
    isNeighborhoodClean: string;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getResponseCount(): Promise<bigint>;
    getResponses(): Promise<Array<SurveyResponse>>;
    getResponsesByEmail(email: string): Promise<Array<SurveyResponse>>;
    getResponsesWithEmail(email: string): Promise<Array<SurveyResponse>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    submitResponse(email: string, isNeighborhoodClean: string, reasonForCleanliness: string, whoIsResponsible: string, isCivicSenseImportant: string): Promise<void>;
}
