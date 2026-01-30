const generateRandomCall = () => {
  const next = Math.floor(100 + Math.random() * 900);
  return { code: `N${next}`, desk: `GUICHÊ ${Math.floor(Math.random() * 5) + 1}` };
};

export default {
  fetchFromApi: async (apiUrl) => {
    await new Promise(r => setTimeout(r, 500));
    return { newCall: generateRandomCall() };
  }
};
