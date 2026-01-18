export const searchFilter = (
  text: string,
  dataSet: any[],
  keys: string[]
) => {
  if (!text) return dataSet;

  const textData = text.toLowerCase();

  return dataSet.filter(item =>
    keys.some(key => {
      const value = key
        .split('.')
        .reduce<any>((obj, keyPart) => obj?.[keyPart], item);

      return typeof value === 'string' &&
        value.toLowerCase().includes(textData);
    })
  );
};
