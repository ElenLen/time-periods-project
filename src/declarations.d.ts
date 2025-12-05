declare module '*.module.css' {
    const classes: { [key: string]: string };
    export default classes;
}

declare module '*.css' {
    const content: { [key: string]: string };
    export default content;
}

declare module 'swiper/modules' {
    export const Navigation: any;
    export const Pagination: any;
}