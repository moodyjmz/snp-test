# Data Store Manager

A React-based CRUD application, simulating a very basic layout and service.

It is quite rough and ready with scant attention to styling. I did consider letting AI at it with instructions to apply tailwind or so. However, I decided to to keep it basic.

## Getting Started

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

## Features

- **Create** new data store configurations
- **View** all data stores in a grid layout
- **Edit** existing data store details
- **Delete** data stores
- **Validation** None
## Architecture

### Service Pattern
- **DataStoreService** (`src/services/DataStore.ts`): In-memory data storage with simulated async operations to mimic real API behaviour
- Separation of concerns between business logic and UI

### React Hook Adapter
- **useDataStore** (`src/feature/data-card/hooks/useDataStore.ts`): Adapter pattern that bridges the service layer with React components
- Handles state management and provides CRUD operations to components

### Components
- **Form** (`src/feature/data-card/components/Form.tsx`): Reusable form component supporting both create and edit modes
- **Card** (`src/feature/data-card/components/Card.tsx`): Display component for individual data stores
- **TypeMenu** (`src/feature/data-card/components/TypeMenu.tsx`): Dropdown selector for storage types

### Type Safety
- Partial centralised type definitions in `src/types/data-store.ts`
- There are TS defs throughout app as I decided to trade off and hit the time

## Technical Decisions

- **In-memory storage**: Simulates async behaviour with 200ms delays to demonstrate proper async handling
- **Service architecture**: Decouples data operations from React, making the service reusable in non-React contexts
- **Single form component**: Handles both create and edit modes to reduce code duplication
- **Type constants**: `DATA_STORE_TYPES` as single source of truth for supported storage types
- **Error Handling**: None
- **Styling**: No time, none
