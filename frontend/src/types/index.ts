export interface Goal {
    _id: string;
    title: string;
    description: string;
    status: 'pending' | 'completed';
    createdAt: string;
}

export type RootStackParamList = {
    Home: undefined;
    CreateGoal: undefined;
    EditGoal: { goal: Goal };
};
