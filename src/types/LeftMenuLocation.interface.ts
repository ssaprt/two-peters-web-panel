export interface Location {
    pathname: string; // путь URL
    search: string; // строка запроса (?key=value)
    hash: string; // хэш (#section)
    state: unknown; // состояние, переданное при навигации
    key: string; // уникальный ключ location
}
