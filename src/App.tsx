import { useState } from 'react';
import { useDataStore } from './feature/data-card/hooks/useDataStore';
import { Form } from './feature/data-card/components/Form';
import { Card } from './feature/data-card/components/Card';
import type { CreateDataStoreCard, DataStoreCard } from './types/data-store';

function App() {
  const { dataStores, createDataStore, updateDataStore, deleteDataStore } = useDataStore();
  const [editingCard, setEditingCard] = useState<DataStoreCard | null>(null);

  const handleCreate = async (data: CreateDataStoreCard) => {
    await createDataStore(data);
  };

  const handleUpdate = async (data: CreateDataStoreCard) => {
    if (editingCard) {
      await updateDataStore(editingCard.id, data);
      setEditingCard(null); // Exit edit mode
    }
  };

  const handleDelete = async (id: string) => {
    await deleteDataStore(id);
    // Clear edit mode if we're deleting the card being edited
    if (editingCard?.id === id) {
      setEditingCard(null);
    }
  };

  return (
    <div style={{ padding: '1rem' }}>
      <h1>Data Store Manager</h1>

      {editingCard ? (
        <>
          <h2>Edit Data Store</h2>
          <Form
            onSubmit={handleUpdate}
            initialData={editingCard}
            onCancel={() => setEditingCard(null)}
          />
        </>
      ) : (
        <>
          <h2>Add New Data Store</h2>
          <Form onSubmit={handleCreate} />
        </>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '1rem',
        marginTop: '2rem'
      }}>
        {dataStores?.map(store => (
          <Card
            key={store.id}
            card={store}
            onEdit={setEditingCard}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default App;