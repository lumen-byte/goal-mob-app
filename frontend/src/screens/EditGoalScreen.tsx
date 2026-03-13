import React, { useState } from 'react';
import { 
    View, 
    Text, 
    StyleSheet, 
    TouchableOpacity, 
    ScrollView, 
    SafeAreaView,
    ActivityIndicator,
    KeyboardAvoidingView,
    Platform
} from 'react-native';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import { ChevronLeft } from 'lucide-react-native';
import InputField from '../components/InputField';
import { updateGoal } from '../services/api';
import { RootStackParamList } from '../types';

type EditGoalRouteProp = RouteProp<RootStackParamList, 'EditGoal'>;

const EditGoalScreen = () => {
    const navigation = useNavigation();
    const route = useRoute<EditGoalRouteProp>();
    const { goal } = route.params;

    const [title, setTitle] = useState(goal.title);
    const [description, setDescription] = useState(goal.description);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{ title?: string; description?: string }>({});

    const handleUpdate = async () => {
        const newErrors: { title?: string; description?: string } = {};
        if (!title.trim()) newErrors.title = 'Title is required';
        if (!description.trim()) newErrors.description = 'Description is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            await updateGoal(goal._id, { title, description });
            navigation.goBack();
        } catch (error) {
            console.error('Error updating goal:', error);
            alert('Failed to update goal. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView 
                behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                style={{ flex: 1 }}
            >
                <View style={styles.header}>
                    <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
                        <ChevronLeft size={24} color="#1E293B" />
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>Edit Goal</Text>
                    <View style={{ width: 40 }} /> 
                </View>

                <ScrollView contentContainerStyle={styles.content}>
                    <Text style={styles.subTitle}>Refine your goal details.</Text>
                    
                    <InputField
                        label="Goal Title"
                        placeholder="e.g., Learn React Native"
                        value={title}
                        onChangeText={(text) => {
                            setTitle(text);
                            if (errors.title) setErrors({ ...errors, title: undefined });
                        }}
                        error={errors.title}
                    />

                    <InputField
                        label="Description"
                        placeholder="Describe your goal..."
                        value={description}
                        onChangeText={(text) => {
                            setDescription(text);
                            if (errors.description) setErrors({ ...errors, description: undefined });
                        }}
                        error={errors.description}
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                        style={styles.textArea}
                    />

                    <TouchableOpacity 
                        style={[styles.updateButton, loading && styles.disabledButton]} 
                        onPress={handleUpdate}
                        disabled={loading}
                    >
                        {loading ? (
                            <ActivityIndicator color="#FFFFFF" />
                        ) : (
                            <Text style={styles.updateButtonText}>Update Goal</Text>
                        )}
                    </TouchableOpacity>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: '#FFFFFF',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderBottomWidth: 1,
        borderBottomColor: '#F1F5F9',
    },
    backButton: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: '#F8FAFC',
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 18,
        fontWeight: '700',
        color: '#1E293B',
    },
    content: {
        padding: 24,
    },
    subTitle: {
        fontSize: 16,
        color: '#64748B',
        marginBottom: 32,
    },
    textArea: {
        height: 120,
        paddingTop: 12,
    },
    updateButton: {
        backgroundColor: '#6366F1',
        height: 56,
        borderRadius: 16,
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 16,
        shadowColor: '#6366F1',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 4,
    },
    disabledButton: {
        opacity: 0.7,
    },
    updateButtonText: {
        color: '#FFFFFF',
        fontSize: 16,
        fontWeight: '700',
    },
});

export default EditGoalScreen;
