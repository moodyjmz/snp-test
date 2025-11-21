import { useState, type FormEvent } from 'react';
import { DATA_STORE_TYPES, type CreateDataStoreCard } from '../../../types/data-store';
import { TypeMenu } from './TypeMenu';

interface FormProps {
    onSubmit: (data: CreateDataStoreCard) => void;
    initialData?: CreateDataStoreCard;
    onCancel?: () => void;
}

export const Form = ({ onSubmit, initialData, onCancel }: FormProps) => {
    const [description, setDescription] = useState(initialData?.description || '');
    const [type, setType] = useState(initialData?.type || DATA_STORE_TYPES[0]);
    const [url, setUrl] = useState(initialData?.url || '');
    const [secretKey, setSecretKey] = useState(initialData?.secretKey || '');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit({ description, type, url, secretKey });
        // Reset form
        setDescription('');
        setType(DATA_STORE_TYPES[0]);
        setUrl('');
        setSecretKey('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Description"
                value={description}
                onChange={e => setDescription(e.target.value)}
            />
            <TypeMenu onChange={setType} value={type} />
            <input
                type="text"
                placeholder="URL"
                value={url}
                onChange={e => setUrl(e.target.value)}
            />
            <input
                type="text"
                placeholder="Secret Key"
                value={secretKey}
                onChange={e => setSecretKey(e.target.value)}
            />
            <button type="submit">Add</button>
            {onCancel && <button type="button" onClick={onCancel}>Cancel</button>}
        </form>
    );
}
