# Shadcn Admin workspace design QA

Source [shadcn-admin live demo](https://shadcn-admin.netlify.app/) from [upstream revision 0b401ca](https://github.com/satnaing/shadcn-admin/tree/0b401ca).

Implementation [local sample workspace](http://127.0.0.1:4174/sample).

Chrome captures are in `%TEMP%\shadcn-design-check`. Each comparison places the source on the left and the implementation on the right.

| State | CSS viewport and size of each capture | Comparison |
| --- | --- | --- |
| Dashboard, dark and light | 1440 × 1000, 1× density | `comparison-desktop.png`, `comparison-light.png` |
| Dashboard, dark mobile | 390 × 844, 1× density | `comparison-mobile.png` |
| Tasks, Users, Settings, Apps and Chats, dark | 1440 × 1000, 1× density | `comparison-tasks.png`, `comparison-users.png`, `comparison-settings.png`, `comparison-apps.png`, `comparison-chats.png` |
| Recent Sales panel, dark | 505 × 485 native-pixel crops from the desktop captures | `comparison-sales-detail.png` |

## Findings and fixes

- The first comparison revealed page-level horizontal scrolling, compressed type, and reversed navigation chevrons in the English workspace. Anchored the skip link, scoped icon direction to the sample, and tuned Tajawal sizing. The final desktop and mobile checks found no page-level horizontal overflow.
- Aligned the dashboard tabs, cards, chart ticks, and Recent Sales rows with the reference spacing. The focused sales comparison shows matching card bounds and consistent row rhythm.
- Matched the integration card heights and connected state. Reused the upstream brand icons and kept the reference light and dark color palette.

## Intentional differences

- The workspace uses Tajawal, deterministic chart values, example accounts, and initials for chat avatars. The sidebar links back to this template.
- Auth links lead to the template’s sign-in and registration screens. Messages, invitations, and integration toggles operate on browser-local demo data.

## Behavior verified

Checked dashboard tabs, CSV export, keyboard search, task create/edit/import and persistence, user invitations, integration filtering, chat and unread state, profile editing, theme and direction controls, and mobile navigation. Chrome reported no page errors during those checks.

final result: passed
