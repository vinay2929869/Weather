// tailwindUtils.js
import { StyleSheet } from 'react-native';

export const tw = StyleSheet.create({
  // Layout
  'flex-1': { flex: 1 },
  'flex-row': { flexDirection: 'row' },
  'flex-wrap': { flexWrap: 'wrap' },
  'items-center': { alignItems: 'center' },
  'justify-center': { justifyContent: 'center' },
  'justify-between': { justifyContent: 'space-between' },
  'self-start': { alignSelf: 'flex-start' },
  
  // Spacing
  'mx-4': { marginHorizontal: 16 },
  'my-2': { marginVertical: 8 },
  'mt-4': { marginTop: 16 },
  'mb-2': { marginBottom: 8 },
  'mb-4': { marginBottom: 16 },
  'mb-6': { marginBottom: 24 },
  'px-4': { paddingHorizontal: 16 },
  'px-5': { paddingHorizontal: 20 },
  'py-2': { paddingVertical: 8 },
  'py-3': { paddingVertical: 12 },
  'py-4': { paddingVertical: 16 },
  'p-2': { padding: 8 },
  'p-4': { padding: 16 },
  'p-6': { padding: 24 },
  
  // Colors
  'bg-white': { backgroundColor: '#FFFFFF' },
  'bg-gray-50': { backgroundColor: '#F9FAFB' },
  'bg-gray-100': { backgroundColor: '#F3F4F6' },
  'bg-gray-300': { backgroundColor: '#D1D5DB' },
  'bg-blue-50': { backgroundColor: '#EFF6FF' },
  'bg-blue-100': { backgroundColor: '#DBEAFE' },
  'bg-blue-600': { backgroundColor: '#2563EB' },
  
  // Text
  'text-xs': { fontSize: 12 },
  'text-sm': { fontSize: 14 },
  'text-base': { fontSize: 16 },
  'text-lg': { fontSize: 18 },
  'text-xl': { fontSize: 20 },
  'font-medium': { fontWeight: '500' },
  'font-semibold': { fontWeight: '600' },
  'font-bold': { fontWeight: '700' },
  'text-gray-600': { color: '#4B5563' },
  'text-gray-700': { color: '#374151' },
  'text-gray-900': { color: '#111827' },
  'text-blue-600': { color: '#2563EB' },
  'text-blue-700': { color: '#1D4ED8' },
  'text-blue-800': { color: '#1E40AF' },
  'text-white': { color: '#FFFFFF' },
  
  // Borders
  'border': { borderWidth: 1 },
  'border-b': { borderBottomWidth: 1 },
  'border-gray-200': { borderColor: '#E5E7EB' },
  'border-gray-300': { borderColor: '#D1D5DB' },
  'border-blue-500': { borderColor: '#3B82F6' },
  'border-l-4': { borderLeftWidth: 4 },
  
  // Border Radius
  'rounded-full': { borderRadius: 9999 },
  'rounded-xl': { borderRadius: 12 },
  
  // Shadow
  'shadow-sm': {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  
  // Position
  'relative': { position: 'relative' },
  'absolute': { position: 'absolute' },
  'right-3': { right: 12 },
  'top-3': { top: 12 },
});

// Helper function to combine multiple styles
export const cn = (...styles) => {
  return styles.map(style => tw[style] || {}).reduce((acc, style) => ({ ...acc, ...style }), {});
};