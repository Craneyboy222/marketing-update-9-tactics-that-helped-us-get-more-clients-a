/* Color utilities */
export const hexToRgb = (hex: string): string => {
  try {
    let parsedHex = hex.replace('#', '');
    if (parsedHex.length === 3) {
      parsedHex = parsedHex.split('').map(char => char + char).join('');
    }
    const bigint = parseInt(parsedHex, 16);
    const r = (bigint >> 16) & 255;
    const g = (bigint >> 8) & 255;
    const b = bigint & 255;
    return `${r}, ${g}, ${b}`;
  } catch (error) {
    console.error('Error in hexToRgb:', error);
    throw new Error('Failed to convert hex to RGB');
  }
};

export const rgbToHex = (r: number, g: number, b: number): string => {
  try {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase()}`;
  } catch (error) {
    console.error('Error in rgbToHex:', error);
    throw new Error('Failed to convert RGB to hex');
  }
};
