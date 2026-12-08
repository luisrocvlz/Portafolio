/**
 * @file projects.js
 * @description Published work, listed in the projects index.
 * Fields ending in `Key` reference translation keys. In `tech`, an entry starting with `tag_`
 * is a translation key; anything else is a proper noun printed as written.
 */

export const projects = [
    {
        id: 'qualitzer',
        href: 'https://qualitzer.com',
        imgSrc: '/img/qualitzer.webp',
        title: 'Qualitzer.com',
        typeKey: 'type_corporate',
        place: 'Chile',
        descKey: 'proj_qualitzer_desc',
        tech: ['React', 'TypeScript', 'Vite'],
    },
    {
        id: 'alba-amor-spa',
        href: 'https://alba-amor-spa.vercel.app',
        imgSrc: '/img/alba_amor_spa.webp',
        title: 'Alba Amor SPA',
        typeKey: 'type_wellness',
        place: 'Venezuela',
        descKey: 'proj_alba_desc',
        tech: ['JavaScript', 'Node.js', 'Express', 'SQLite'],
    },
    {
        id: 'duarte-abogados',
        href: 'https://duarteabogados.cl',
        imgSrc: '/img/duarte_abogados.webp',
        title: 'DuarteAbogados.cl',
        typeKey: 'type_legal',
        place: 'Chile',
        descKey: 'proj_duarte_desc',
        tech: ['WordPress', 'SEO'],
    },
    {
        id: 'passos-atenciosos',
        href: 'https://passosatenciosos.pt',
        imgSrc: '/img/passos_atenciosos.webp',
        title: 'Passosatenciosos.pt',
        typeKey: 'type_health',
        place: 'Portugal',
        descKey: 'proj_passos_desc',
        tech: ['CMS', 'tag_accessibility'],
    },
    {
        id: 'paz-e-serenidade',
        href: 'https://pazeserenidade.pt',
        imgSrc: '/img/paz_e_serenidade.webp',
        title: 'Pazeserenidade.pt',
        typeKey: 'type_store',
        place: 'Portugal',
        descKey: 'proj_paz_desc',
        tech: ['tag_store'],
    },
    {
        id: 'linea-amarilla',
        href: 'https://lineaamarillahs.cl',
        imgSrc: '/img/linea_amarilla.webp',
        title: 'Lineaamarillahs.cl',
        typeKey: 'type_services',
        place: 'Chile',
        descKey: 'proj_linea_desc',
        tech: ['tag_webdesign', 'tag_responsive'],
    },
    {
        id: 'replikka',
        href: 'https://replikka.cl',
        imgSrc: '/img/repplika.webp',
        title: 'Replikka.cl',
        typeKey: 'type_store',
        place: 'Chile',
        descKey: 'proj_replikka_desc',
        tech: ['Clientify', 'tag_frontend'],
    },
    {
        id: 'vene-converter',
        href: 'https://github.com/luisrocvlz/vene_converter',
        imgSrc: '/img/vene_converter.webp',
        title: 'VeneConverter',
        typeKey: 'type_app',
        place: 'Venezuela',
        descKey: 'proj_vene_desc',
        tech: ['Android', 'tag_restapi'],
    },
    {
        id: 'tienda-virtual',
        href: 'https://github.com/luisrocvlz/tienda-virtual',
        imgSrc: '/img/tienda_virtual.webp',
        titleKey: 'proj_thesis_title',
        typeKey: 'type_thesis',
        place: 'Venezuela',
        descKey: 'proj_thesis_desc',
        tech: ['PHP', 'JavaScript', 'PayPal'],
    },
    {
        id: 'portfolio',
        href: 'https://github.com/luisrocvlz/Portafolio',
        imgSrc: null,
        titleKey: 'proj_portfolio_title',
        typeKey: 'type_portfolio',
        place: null,
        descKey: 'proj_portfolio_desc',
        tech: ['Vite', 'Tailwind CSS', 'tag_opensource'],
    },
];

/**
 * Own projects kept in private repositories, with no public version: listed by name only,
 * with no link and no screenshot.
 */
export const privateProjects = [
    {
        id: 'venetrack',
        title: 'VeneTrack',
        typeKey: 'type_app',
        descKey: 'proj_venetrack_desc',
        tech: ['Kotlin', 'Jetpack Compose', 'Room'],
    },
    {
        id: 'electricwatch',
        title: 'ElectricWatch',
        typeKey: 'type_app',
        descKey: 'proj_electric_desc',
        tech: ['Kotlin', 'Room'],
    },
    {
        id: 'fin-glass',
        title: 'Fin Glass',
        typeKey: 'type_web_app',
        descKey: 'proj_finglass_desc',
        tech: ['React', 'Tailwind CSS'],
    },
    {
        id: 'autodata',
        titleKey: 'proj_autodata_title',
        typeKey: 'type_automation',
        descKey: 'proj_autodata_desc',
        tech: ['Python', 'Selenium'],
    },
];
