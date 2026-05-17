import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DomainSelectScreen from '../screens/DomainSelect/DomainSelect';

export type RootStackParamList = {
  DomainSelect: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="DomainSelect"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="DomainSelect" component={DomainSelectScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
