import dayjs from 'dayjs';

export const dateFormaToYYYYMMDDHHmm = (val) => dayjs(val).format('YYYY-MM-DD HH:mm');
