export function getSavedNumerologyData() {
    if (typeof window !== 'undefined') {
        const saved = localStorage.getItem('numerologyData');
        return saved ? JSON.parse(saved) : null;
    }
    return null;
}