import { useState, useEffect, type FormEvent } from 'react';
import { DATA_STORE_TYPES, type CreateDataStoreCard, type DataStoreCard } from '../../../types/data-store';
import { TypeMenu } from './TypeMenu';

interface FormProps {
    onSubmit: (data: CreateDataStoreCard) => void;
    initialData?: CreateDataStoreCard | DataStoreCard;
    onCancel?: () => void;
}

export const Form = ({ onSubmit, initialData, onCancel }: FormProps) => {
    const [description, setDescription] = useState(initialData?.description || '');
    const [type, setType] = useState(initialData?.type || DATA_STORE_TYPES[0]);
    const [url, setUrl] = useState(initialData?.url || '');
    const [secretKey, setSecretKey] = useState(initialData?.secretKey || '');

    // Update form state when initialData changes
    useEffect(() => {
        setDescription(initialData?.description || '');
        setType(initialData?.type || DATA_STORE_TYPES[0]);
        setUrl(initialData?.url || '');
        setSecretKey(initialData?.secretKey || '');
    }, [initialData]);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        onSubmit({ description, type, url, secretKey });
        
        // Only reset form if not in edit mode
        if (!initialData) {
            setDescription('');
            setType(DATA_STORE_TYPES[0]);
            setUrl('');
            setSecretKey('');
        }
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
            <button type="submit">
                {initialData ? 'Update' : 'Add'}
            </button>
            {onCancel && (
                <button type="button" onClick={onCancel}>
                    Cancel
                </button>
            )}
        </form>
    );
};
