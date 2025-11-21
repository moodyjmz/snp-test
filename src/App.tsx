import { useDataStore } from './feature/data-card/hooks/useDataStore';
import { Form } from './feature/data-card/components/Form';
import { Card } from './feature/data-card/components/Card';

function App() {
    const { dataStores, createDataStore, deleteDataStore } = useDataStore();

    return (
        <div style={{ padding: '2rem' }}>
            <h1>Data Store Manager</h1>
            <Form onSubmit={createDataStore} />
            <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(3, 1fr)', 
                gap: '1rem',
                marginTop: '2rem' 
            }}>
              {/* Should be spun out into its own component in a larger app - cut down on renders */}
                {dataStores?.map(store => (
                    <Card key={store.id} card={store} onDelete={deleteDataStore} />
                ))}
            </div>
        </div>
    );
}
export default App;