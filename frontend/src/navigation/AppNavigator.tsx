import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from '../types';

import HomeScreen from '../screens/HomeScreen';
import CreateGoalScreen from '../screens/CreateGoalScreen';
import EditGoalScreen from '../screens/EditGoalScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Home"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: '#FFFFFF' },
                }}
            >
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="CreateGoal" component={CreateGoalScreen} />
                <Stack.Screen name="EditGoal" component={EditGoalScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
