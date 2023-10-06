export const cleanHTML = (value: string) => value.replace(/<\/?[^>]+(>|$)/g, '')
