// A stray package-lock.json in the home folder confuses Next's root detection; pin it here.
export default { turbopack: { root: import.meta.dirname } };
