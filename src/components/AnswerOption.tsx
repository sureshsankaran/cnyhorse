/**
 * Answer Option Component
 * 
 * A selectable answer button with animation support.
 */

import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, Text, StyleSheet, Animated, View } from 'react-native';
import { AnswerOptionProps } from '../types';
import { colors, spacing, borderRadius, typography } from '../theme';

const AnswerOption: React.FC<AnswerOptionProps> = ({
  text,
  index,
  isSelected,
  onPress,
}) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const borderAnim = useRef(new Animated.Value(0)).current;
  
  useEffect(() => {
    // Animate selection state
    Animated.spring(borderAnim, {
      toValue: isSelected ? 1 : 0,
      friction: 8,
      tension: 100,
      useNativeDriver: false, // borderWidth can't use native driver
    }).start();
  }, [isSelected]);

  const handlePress = () => {
    // Scale animation on press
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.97,
        duration: 50,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 5,
        tension: 100,
        useNativeDriver: true,
      }),
    ]).start();
    
    onPress(index);
  };

  const borderWidth = borderAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 2],
  });

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <Animated.View
      style={[
        { transform: [{ scale: scaleAnim }] },
      ]}
    >
      <TouchableOpacity
        testID={`answer-option-${index}`}
        style={[
          styles.option,
          isSelected && styles.optionSelected,
        ]}
        onPress={handlePress}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel={text}
        accessibilityState={{ selected: isSelected }}
      >
        <View style={[
          styles.optionLabel,
          isSelected && styles.optionLabelSelected,
        ]}>
          <Text style={[
            styles.optionLabelText,
            isSelected && styles.optionLabelTextSelected,
          ]}>
            {optionLabels[index]}
          </Text>
        </View>
        <Text style={[
          styles.optionText,
          isSelected && styles.optionTextSelected,
        ]}>
          {text}
        </Text>
        {isSelected && (
          <View style={styles.checkmark}>
            <Text style={styles.checkmarkText}>✓</Text>
          </View>
        )}
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.card,
    padding: spacing.md,
    paddingRight: spacing.xl,
    borderRadius: borderRadius.lg,
    marginBottom: spacing.md,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  optionSelected: {
    backgroundColor: colors.accents.purple,
    borderColor: colors.primary,
  },
  optionLabel: {
    width: 36,
    height: 36,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.light,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  optionLabelSelected: {
    backgroundColor: colors.primary,
  },
  optionLabelText: {
    color: colors.text.secondary,
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
  },
  optionLabelTextSelected: {
    color: colors.text.primary,
  },
  optionText: {
    flex: 1,
    color: colors.text.primary,
    fontSize: typography.fontSize.md,
    lineHeight: typography.fontSize.md * typography.lineHeight.normal,
  },
  optionTextSelected: {
    color: colors.text.primary,
    fontWeight: typography.fontWeight.medium,
  },
  checkmark: {
    width: 24,
    height: 24,
    borderRadius: borderRadius.full,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: spacing.sm,
  },
  checkmarkText: {
    color: colors.text.primary,
    fontSize: typography.fontSize.sm,
    fontWeight: typography.fontWeight.bold,
  },
});

export default AnswerOption;
