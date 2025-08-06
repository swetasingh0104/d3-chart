export const getInitials = (string) => {
  if (string === null || string === undefined) {
    return 'NA';
  }

  if (typeof string === 'string') {
    string = string.toUpperCase();
    string = string
      .split(/\s/)
      .reduce((response, word) => (response += word.slice(0, 1)), '');

    if (string.length > 2) {
      return string.slice(0, 3);
    }

    return string;
  }

  return 'NA'; // If the input is not null, undefined, or a string, return 'NA'
};
