const usd = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD', currencyDisplay: 'narrowSymbol' });

export const POR_CONFIRMAR = 'Precio por confirmar';
export const dinero = (centavos: number) => usd.format(centavos / 100).replace(/\s/g, '');
export const precio = (centavos: number | null) => (centavos === null ? POR_CONFIRMAR : dinero(centavos));

export const normalizar = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
export const unidades = (n: number) => `${n} ${n === 1 ? 'unidad' : 'unidades'}`;
