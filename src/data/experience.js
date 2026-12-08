/**
 * @file experience.js
 * @description Career data.
 *
 * `timeline`        → work and education, newest first.
 * `collaborations`  → private systems (NDA repositories). No link to a repository is shown, and
 *                     no client is named except Qualitzer, which gave permission.
 *
 * Fields ending in `Key` reference translation keys in src/data/translations.js.
 */

export const timeline = [
    {
        id: 'current-job',
        periodKey: 'exp_current_period',
        roleKey: 'exp_current_role',
        placeKey: 'exp_current_place',
        descKey: 'exp_current_desc',
        current: true,
    },
    {
        id: 'freelance',
        periodKey: 'exp_freelance_period',
        roleKey: 'exp_freelance_role',
        placeKey: 'exp_freelance_place',
        descKey: 'exp_freelance_desc',
        current: false,
    },
    {
        id: 'education',
        periodKey: 'exp_education_period',
        roleKey: 'exp_education_role',
        placeKey: 'exp_education_place',
        descKey: 'exp_education_desc',
        current: false,
    },
];

export const collaborations = [
    { id: 'erp', nameKey: 'collab_erp_name', descKey: 'collab_erp_desc' },
    { id: 'machinery', nameKey: 'collab_machinery_name', descKey: 'collab_machinery_desc' },
    { id: 'union', nameKey: 'collab_union_name', descKey: 'collab_union_desc' },
];
