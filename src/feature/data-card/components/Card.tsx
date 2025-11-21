import type { DataStoreCard } from '../../../types/data-store';

interface CardProps {
    card: DataStoreCard;
    onDelete: (id: string) => void;
}

export const Card = ({ card, onDelete }: CardProps) => {
    return (
        <div style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '4px' }}>
            <h3>{card.type}</h3>
            <p><strong>Description:</strong> {card.description}</p>
            <p><strong>URL:</strong> {card.url}</p>
            <p><strong>Secret:</strong> {card.secretKey}</p>
            <button onClick={() => onDelete(card.id)}>Delete</button>
        </div>
    );
};
