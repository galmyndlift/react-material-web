# React Material Web

A React component library that wraps Google Material Web components, exposing them as idiomatic React components that completely hide Web Component implementation details. The result feels like a first-class React UI library.

## Installation

```bash
npm install react-material-web
```

**Peer Dependencies:**

- `react` ^18.0.0
- `react-dom` ^18.0.0
- `@material/web` (included as a dependency)

## Basic Usage

```tsx
import { Button, TextField, ThemeProvider } from 'react-material-web';

function App() {
  return (
    <ThemeProvider>
      <Button variant="filled" onClick={() => console.log('Clicked!')}>
        Click Me
      </Button>
      
      <TextField 
        label="Name" 
        onChange={(value) => console.log(value)} 
      />
    </ThemeProvider>
  );
}
```

## Button Component

The `Button` component wraps Material Web button components and supports three variants:

- `filled` (default)
- `outlined`
- `text`

### Example

```tsx
import { Button } from 'react-material-web';

function ButtonExamples() {
  return (
    <>
      <Button variant="filled" onClick={() => alert('Filled!')}>
        Filled Button
      </Button>
      
      <Button variant="outlined" onClick={() => alert('Outlined!')}>
        Outlined Button
      </Button>
      
      <Button variant="text" disabled>
        Disabled Text Button
      </Button>
    </>
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `variant` | `'filled' \| 'outlined' \| 'text'` | `'filled'` | Button variant |
| `disabled` | `boolean` | `false` | Whether the button is disabled |
| `onClick` | `() => void` | - | Click handler |
| `children` | `React.ReactNode` | - | Button content |
| `className` | `string` | - | Additional CSS class name |

## TextField Component

The `TextField` component wraps Material Web outlined text field and supports both controlled and uncontrolled usage.

### Controlled Example

```tsx
import { useState } from 'react';
import { TextField } from 'react-material-web';

function ControlledTextField() {
  const [value, setValue] = useState('');
  
  return (
    <TextField 
      label="Name" 
      value={value}
      onChange={(newValue) => setValue(newValue)}
    />
  );
}
```

### Uncontrolled Example

```tsx
import { TextField } from 'react-material-web';

function UncontrolledTextField() {
  return (
    <TextField 
      label="Email" 
      defaultValue="user@example.com"
      onChange={(value) => console.log(value)}
    />
  );
}
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `label` | `string` | - | Label text |
| `value` | `string` | - | Controlled value |
| `defaultValue` | `string` | - | Uncontrolled default value |
| `disabled` | `boolean` | `false` | Whether the field is disabled |
| `onChange` | `(value: string) => void` | - | Change handler. Receives the new value as a string. |
| `className` | `string` | - | Additional CSS class name |

**Note:** Use either `value` (controlled) or `defaultValue` (uncontrolled), but not both.

## Theming

The `ThemeProvider` component applies Material Design 3 theme tokens via CSS variables. It uses inline style injection to apply `--md-sys-*` CSS variables.

### Example

```tsx
import { ThemeProvider } from 'react-material-web';
import type { MaterialTheme } from 'react-material-web';

const customTheme: MaterialTheme = {
  color: {
    primary: '#6200EE',
    onPrimary: '#FFFFFF',
    primaryContainer: '#EADDFF',
    onPrimaryContainer: '#21005D',
    // ... more color tokens
  },
};

function App() {
  return (
    <ThemeProvider theme={customTheme}>
      {/* Your app components */}
    </ThemeProvider>
  );
}
```

The `ThemeProvider` automatically converts camelCase property names to kebab-case CSS variables with the `--md-sys-color-` prefix. For example:

- `primary` → `--md-sys-color-primary`
- `onPrimary` → `--md-sys-color-on-primary`
- `primaryContainer` → `--md-sys-color-primary-container`

## Why Refs Are Hidden

This library intentionally hides Web Component refs from consumers. Instead of requiring users to work with Web Component APIs directly, all interactions happen through idiomatic React props and callbacks.

**Benefits:**

1. **Familiar API**: Components feel like native React components
2. **Type Safety**: Full TypeScript support with React types
3. **Encapsulation**: Web Component implementation details are abstracted away
4. **Easier Migration**: If you ever need to switch implementations, your component API remains the same

Internally, the library uses hooks like `useMergedRefs`, `useWebComponentEvent`, and `usePropertySync` to bridge React's declarative model with Web Components' imperative APIs. This allows you to use these components exactly as you would any other React component library.

## Technical Details

- **React 18+** with hooks and `forwardRef`
- **TypeScript** with strict mode enabled
- **Vite** library mode build
- **ESM** output with tree-shaking support
- All Material Web imports are centralized in `src/material.ts`
- No CSS-in-JS libraries used
- Uses native DOM events (not React synthetic events)

## License

MIT
