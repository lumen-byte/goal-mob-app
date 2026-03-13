import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import { CheckCircle2, Edit3, Trash2 } from 'lucide-react-native';
import { Goal } from '../types';

interface GoalCardProps {
    goal: Goal;
    onToggleComplete: (id: string) => void;
    onEdit: (goal: Goal) => void;
    onDelete: (id: string) => void;
}

const GoalCard: React.FC<GoalCardProps> = ({ goal, onToggleComplete, onEdit, onDelete }) => {
    const isCompleted = goal.status === 'completed';

    const handleDelete = () => {
        Alert.alert(
            "Delete Goal",
            "Are you sure you want to delete this goal?",
            [
                { text: "Cancel", style: "cancel" },
                { text: "Delete", style: "destructive", onPress: () => onDelete(goal._id) }
            ]
        );
    };

    return (
        <View style={[styles.card, isCompleted && styles.completedCard]}>
            <View style={styles.header}>
                <View style={styles.titleContainer}>
                    <Text style={[styles.title, isCompleted && styles.completedText]}>{goal.title}</Text>
                    <View style={[styles.badge, isCompleted ? styles.completedBadge : styles.pendingBadge]}>
                        <Text style={[styles.badgeText, isCompleted ? styles.completedBadgeText : styles.pendingBadgeText]}>
                            {isCompleted ? 'Completed' : 'Pending'}
                        </Text>
                    </View>
                </View>
                {isCompleted && <CheckCircle2 size={20} color="#10B981" />}
            </View>

            <Text style={[styles.description, isCompleted && styles.completedText]} numberOfLines={2}>
                {goal.description}
            </Text>

            <View style={styles.footer}>
                <View style={styles.actions}>
                    {!isCompleted && (
                        <TouchableOpacity 
                            style={styles.actionButton} 
                            onPress={() => onToggleComplete(goal._id)}
                            activeOpacity={0.7}
                        >
                            <CheckCircle2 size={18} color="#6366F1" />
                            <Text style={styles.actionText}>Mark Done</Text>
                        </TouchableOpacity>
                    )}
                    
                    <TouchableOpacity 
                        style={styles.actionButton} 
                        onPress={() => onEdit(goal)}
                        activeOpacity={0.7}
                    >
                        <Edit3 size={18} color="#64748B" />
                        <Text style={[styles.actionText, { color: '#64748B' }]}>Edit</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={styles.actionButton} 
                        onPress={handleDelete}
                        activeOpacity={0.7}
                    >
                        <Trash2 size={18} color="#EF4444" />
                        <Text style={[styles.actionText, { color: '#EF4444' }]}>Delete</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
        borderWidth: 1,
        borderColor: '#F1F5F9',
    },
    completedCard: {
        backgroundColor: '#F8FAFC',
        opacity: 0.8,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 8,
    },
    titleContainer: {
        flex: 1,
        marginRight: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
        marginBottom: 4,
    },
    completedText: {
        textDecorationLine: 'line-through',
        color: '#94A3B8',
    },
    description: {
        fontSize: 14,
        color: '#64748B',
        lineHeight: 20,
        marginBottom: 16,
    },
    badge: {
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 6,
        alignSelf: 'flex-start',
    },
    pendingBadge: {
        backgroundColor: '#EEF2FF',
    },
    completedBadge: {
        backgroundColor: '#ECFDF5',
    },
    badgeText: {
        fontSize: 11,
        fontWeight: '600',
    },
    pendingBadgeText: {
        color: '#6366F1',
    },
    completedBadgeText: {
        color: '#10B981',
    },
    footer: {
        borderTopWidth: 1,
        borderTopColor: '#F1F5F9',
        paddingTop: 12,
    },
    actions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    actionButton: {
        flexDirection: 'row',
        alignItems: 'center',
        marginRight: 20,
    },
    actionText: {
        marginLeft: 6,
        fontSize: 13,
        fontWeight: '600',
        color: '#6366F1',
    },
});

export default GoalCard;
