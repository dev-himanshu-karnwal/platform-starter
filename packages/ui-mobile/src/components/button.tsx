import {
  TouchableOpacity,
  Text,
  StyleSheet,
  type TouchableOpacityProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { colors } from '@platform/theme';

export interface ButtonProps extends TouchableOpacityProps {
  title: string;
  variant?: 'primary' | 'outline' | 'ghost';
  textStyle?: TextStyle;
}

const variantStyles: Record<string, { button: ViewStyle; text: TextStyle }> = {
  primary: {
    button: { backgroundColor: colors.primary[600] },
    text: { color: '#ffffff' },
  },
  outline: {
    button: { backgroundColor: 'transparent', borderWidth: 1, borderColor: colors.neutral[300] },
    text: { color: colors.neutral[900] },
  },
  ghost: {
    button: { backgroundColor: 'transparent' },
    text: { color: colors.neutral[900] },
  },
};

export function Button({ title, variant = 'primary', style, textStyle, ...props }: ButtonProps) {
  const v = variantStyles[variant] ?? variantStyles.primary!;
  return (
    <TouchableOpacity style={[styles.button, v.button, style]} activeOpacity={0.8} {...props}>
      <Text style={[styles.text, v.text, textStyle]}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: 16,
    fontWeight: '600',
  },
});
