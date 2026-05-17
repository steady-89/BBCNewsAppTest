import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DomainSelectScreen from '../screens/DomainSelect/DomainSelect';
import ArticlesScreen from '../screens/Articles/Articles';
import { Domain } from '../types';

export type RootStackParamList = {
  DomainSelect: undefined;
  Articles: { selectedDomains: Domain[] };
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
        <Stack.Screen name="Articles" component={ArticlesScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
