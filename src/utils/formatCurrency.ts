export const formatCurrency = (price: number) => {
    return new Intl.NumberFormat("es-mx", {
        style: "currency",
        currency: "MXN",
        maximumFractionDigits: 2
    }).format(price)
};