const STORAGE_KEY = 'professionalToDoListsData';

/**
 * завантажує дані зі LocalStorage.
 * @returns {Array} масив об'єктів списків справ.
 */
export function loadData() {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    } catch (e) {
        console.error("Local Storage Error: Помилка завантаження даних.", e);
        return [];
    }
}

/**
 * збереження даних у LocalStorage.
 * @param {Array} lists - масив списків справ
 */
export function saveData(lists) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lists));
    } catch (e) {
        console.error("Local Storage Error: Помилка збереження даних.", e);
    }
}