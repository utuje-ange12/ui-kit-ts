# UI Kit TS
Typed React 19 component library (Vite, Tailwind v4, TypeScript strict).

## Run
    npm install
    npm run dev
    npm run build

## Components
| Component | Props type | Variants / sizes |
|---|---|---|
| Button | ButtonProps | primary, secondary, outline, ghost, danger / sm, md, lg |
| Alert | AlertProps | info, success, warning, error |
| Input, Textarea, Checkbox | InputProps, TextareaProps, CheckboxProps | - |
| Select<T> | SelectProps<T> | generic |
| Card | CardProps<E> | padding: none, md, lg |
| Tabs, TabList, Tab, TabPanel | TabsProps, TabListProps, TabProps | - |
| Spinner | SpinnerProps | sm, md |


## Polymorphic `as`
The `as` prop lets `Card` render as a different element, such as a `div`, `section` or link, while keeping the same style. TypeScript uses the chosen element to decide which props are allowed. That's why `href` works with `as="a"`, but causes an error with `as="section"`, which has no `href`.

## Who built what
- utuje-ange12: ran the project locally, pushed it to GitHub and deployed it on Vercel.
- AI help: Claude wrote the components, type tests, style guide and most of the README, including the `as` explanation (edited by me).

## Live URL
https://ui-kit-ts-gilt.vercel.app/


## Type tests (src/type-tests.tsx)
Invalid variant; invalid size; onRetry on info alert; Input without label; href on section Card; Tab without value; Select without getKey.


