import { useState } from 'react';

export const useClipboard = (): [string, (text: string) => void, boolean] => {
  const [clipboard, setClipboard] = useState<string>('');
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setClipboard(text);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }).catch(err => console.error('Could not copy text: ', err));
  };

  return [clipboard, copyToClipboard, isCopied];
};