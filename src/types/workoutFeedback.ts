export type EffortLevel = 1 | 2 | 3 | 4 | 5;

export type WorkoutFeedback = {
    effort: EffortLevel;
    completed: boolean;
    notes?: string;

    //sinais importantes
    pain?: boolean;
}