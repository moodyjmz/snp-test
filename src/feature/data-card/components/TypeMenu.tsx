import { DATA_STORE_TYPES, type DataStoreType } from '../../../types/data-store';

interface SelectProps {
    value: DataStoreType;
    onChange: (value: DataStoreType) => void;
}

export const TypeMenu = ({ value, onChange }: SelectProps) => {
    return (
        <select 
            value={value} 
            onChange={e => onChange(e.target.value as DataStoreType)}
        >
            {DATA_STORE_TYPES.map(type => (
                <option key={type} value={type}>
                    {type}
                </option>
            ))}
        </select>
    );
};
