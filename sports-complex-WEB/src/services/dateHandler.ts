const toDateBeforeYears = (years: number): Date => {
    const date = new Date();

    date.setFullYear(date.getFullYear() - years);

    return date;
};

const toLocalDate = (date: Date): Date => {
    const offset = date.getTimezoneOffset();
    const offsettedDate = new Date(date.getTime() - offset * 60 * 1000);

    return offsettedDate;
};

const toLocalDateString = (date: Date): string => {
    const offset = date.getTimezoneOffset();
    const offsettedDate = new Date(date.getTime() - offset * 60 * 1000);

    return offsettedDate.toISOString().slice(0, 10);
};

const toLocalTimeString = (date: Date): string => {
    const offset = date.getTimezoneOffset();
    const offsettedDate = new Date(date.getTime() - offset * 60 * 1000);

    return offsettedDate.toISOString().slice(11, 16);
};

export { toDateBeforeYears, toLocalDate, toLocalDateString, toLocalTimeString };
