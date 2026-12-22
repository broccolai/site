export interface LotusApp {
    readonly id: 'zen' | 'steam' | 'obs' | 'explorer' | 'discord';
    readonly name: string;
    readonly icon?: string;
    readonly running?: boolean;
}
