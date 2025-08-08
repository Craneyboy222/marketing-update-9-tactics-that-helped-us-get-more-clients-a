/* Image utilities */
export const resizeImage = async (file: File, maxWidth: number, maxHeight: number): Promise<File> => {
  try {
    const img = document.createElement('img');
    const canvas = document.createElement('canvas');
    const reader = new FileReader();

    return new Promise((resolve, reject) => {
      reader.onload = (e) => {
        if (e.target && e.target.result) {
          img.src = e.target.result as string;
        }
      };

      reader.onerror = (error) => {
        console.error('Error reading file:', error);
        reject('Failed to read the image file');
      };

      img.onload = () => {
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject('Failed to get canvas context');
          return;
        }

        const scale = Math.min(maxWidth / img.width, maxHeight / img.height);
        canvas.width = img.width * scale;
        canvas.height = img.height * scale;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        canvas.toBlob((blob) => {
          if (blob) {
            resolve(new File([blob], file.name, { type: file.type }));
          } else {
            reject('Failed to convert canvas to blob');
          }
        }, file.type);
      };

      reader.readAsDataURL(file);
    });
  } catch (error) {
    console.error('Error in resizeImage:', error);
    throw new Error('Failed to resize image');
  }
};
