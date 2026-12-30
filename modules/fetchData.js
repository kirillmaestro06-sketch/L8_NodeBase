async function fetchData(url) {
  const state = {
    data: [],
    isLoading: true,
    error: null,
  };

  try {
    const res = await fetch(url);
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    state.data = await res.json();
  } catch (err) {
    state.error = err;
  } finally {
    state.isLoading = false;
  }

  return state;
}

module.exports = { fetchData };
