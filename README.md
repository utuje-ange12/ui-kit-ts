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


## Type tests (src/type-tests.tsx)
Invalid variant; invalid size; onRetry on info alert; Input without label; href on section Card; Tab without value; Select without getKey.


