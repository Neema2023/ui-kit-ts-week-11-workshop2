# ui-kit-ts

A typed React 19 component library (Vite, TypeScript strict, Tailwind v4, clsx) with a style-guide page.

## Run
    npm install
    npm run dev
    npm run build

## Deploy

Live URL: 

## Components
| Component | Props type | Variants / sizes |
|---|---|---|
| Button | ButtonProps | primary, secondary, outline, ghost, danger / sm, md, lg |
| Spinner | SpinnerProps | sm, md |
| Badge | BadgeProps | neutral, success, warning, danger |
| Alert | AlertProps | info, success, warning, error |
| Input, Textarea, Checkbox | InputProps, TextareaProps, CheckboxProps | none |
| Select<T>, List<T> | SelectProps<T>, ListProps<T> | none |
| Card | CardProps<E> | padding: none, md, lg |
| Tabs, TabList, Tab, TabPanel | TabsProps, TabListProps, TabProps, TabPanelProps | none |

## The polymorphic `as` prop
`Card` is generic over `E extends ElementType`. TypeScript infers `E` from `as`, then
`ComponentPropsWithRef<E>` supplies that element's native props and ref. `Omit` removes
names that Card defines itself. So `as="a"` accepts `href`, while `as="section"` rejects it.

## Type tests (src/type-tests.tsx)
1. Invalid Button variant
2. `onRetry` on an info Alert
3. Input without a label
4. `href` on a section Card
5. Invalid Badge variant
6. Select without `getKey`
7. Select value of the wrong type
8. Invalid Spinner size
9. Textarea without a label
10. Checkbox without a label
11. List without `renderItem`
12. Tab without a value


