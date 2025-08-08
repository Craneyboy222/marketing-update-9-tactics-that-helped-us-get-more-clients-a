/* Object utilities */
import { cloneDeep, isEqual } from 'lodash';

export const deepClone = (obj: any): any => {
  try {
    return cloneDeep(obj);
  } catch (error) {
    console.error('Error in deepClone:', error);
    throw new Error('Failed to clone object');
  }
};

export const deepEqual = (obj1: any, obj2: any): boolean => {
  try {
    return isEqual(obj1, obj2);
  } catch (error) {
    console.error('Error in deepEqual:', error);
    throw new Error('Failed to compare objects');
  }
};
