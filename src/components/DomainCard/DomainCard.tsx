import React from 'react';
import { View, Text, Pressable } from 'react-native';
import useThemeStyles from '../../hooks/useThemeStyles';
import { Domain } from '../../types';
import createStyles from './DomainCard.styles';

interface DomainCardProps {
  domain: Domain;
  isSelected: boolean;
  onPress: (domain: Domain) => void;
}

const DomainCard = ({ domain, isSelected, onPress }: DomainCardProps) => {
  const styles = useThemeStyles(createStyles);

  return (
    <Pressable
      onPress={() => onPress(domain)}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: isSelected }}
      accessibilityLabel={`${domain.label}, ${
        isSelected ? 'selected' : 'not selected'
      }`}
      style={({ pressed }) => [
        styles.card,
        isSelected && { ...styles.cardSelected, borderColor: domain.color },
        pressed && styles.pressed,
      ]}
    >
      <View
        style={[styles.colorDot, { backgroundColor: domain.color }]}
        accessibilityElementsHidden
        importantForAccessibility="no"
      />
      <Text style={styles.label}>{domain.label}</Text>
      <Text style={styles.url}>{domain.url}</Text>
      {isSelected && (
        <View style={[styles.checkmark, { backgroundColor: domain.color }]}>
          <Text style={styles.checkmarkText}>✓</Text>
        </View>
      )}
    </Pressable>
  );
};

export default DomainCard;
