import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import DomainSelectScreen from '../screens/DomainSelect/DomainSelect';
import ArticlesScreen from '../screens/Articles/Articles';
import { Domain } from '../types';
import ArticleScreen from '../screens/Article/Article';

export type RootStackParamList = {
  DomainSelect: undefined;
  Articles: { selectedDomains: Domain[] };
  Article: { url: string; title: string };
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
        <Stack.Screen name="Article" component={ArticleScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
