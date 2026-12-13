export class FavoriteService {
    private static readonly KEY: string = 'travel_favorite_ids';
    static getIds(): number[] {
        const raw: string | undefined = AppStorage.get<string>(FavoriteService.KEY);
        if (raw === undefined || raw.length === 0) {
            return [];
        }
        try {
            const parsed: number[] = JSON.parse(raw) as number[];
            return parsed;
        }
        catch (e) {
            return [];
        }
    }
    static isFavorite(id: number): boolean {
        const ids: number[] = FavoriteService.getIds();
        return ids.indexOf(id) >= 0;
    }
    static toggle(id: number): boolean {
        const ids: number[] = FavoriteService.getIds();
        const index: number = ids.indexOf(id);
        let added: boolean = false;
        if (index >= 0) {
            ids.splice(index, 1);
        }
        else {
            ids.push(id);
            added = true;
        }
        AppStorage.setOrCreate<string>(FavoriteService.KEY, JSON.stringify(ids));
        return added;
    }
}
