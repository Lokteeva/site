// Цветовая палитра UI-kit

export const uiColors = {
  textHeading: '#101828',
  textBody: '#4A5565',
  textBodySubtle: '#6A7282',
  bgBrand: '#1F50FE',
  orange500: '#FF5A1F',
  gray900: '#101828',
  bgWhite: '#FFFFFF',
  borderDefault: '#E5E7EB',
  cardGraphite: '#5D5D5D',
  cardGray: '#797979',
  bgNeutralSecondarySoft: '#F9FAFB',
} as const

export type ColorKey = keyof typeof uiColors
