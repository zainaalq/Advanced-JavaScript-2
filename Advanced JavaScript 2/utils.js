export const fetchData = async (url) => {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error('Verkko- tai palvelinvirhe');
    return await res.json();
  } catch (err) {
    console.error(err);
    throw err;
  }
};
