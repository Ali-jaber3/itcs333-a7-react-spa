export default function ItemList({ items, onSelect }) {
  return (
    <ul>
      {items.map(item => (
        <li key={item.id}>
          <button
            type="button"
            onClick={() => onSelect(item)}
          >
            {item.name}
          </button>
        </li>
      ))}
    </ul>
  );
}