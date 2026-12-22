// ITCS333 A7 starter — root component.
// Build your app here (or split into components in src/components/).
// The API base is /api/items (mocked in tests and in dev via src/mocks).
import { useState, useEffect } from 'react';

import ItemList from './components/ItemList';
import ItemDetail from './components/ItemDetail';
import AddItemForm from './components/AddItemForm';

export default function App() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  async function fetchItems() {
    setLoading(true);
    setError('');

    try {const response = await fetch('/api/items');

      if (!response.ok) {throw new Error('Failed to fetch items'); }

      const data = await response.json();

      setItems(data);
     } 
    catch (err) { setError(err.message);}
     finally {setLoading(false); }
  }

  useEffect(() => {fetchItems(); }, []);

  async function addItem(name) {
    const response = await fetch('/api/items', {
      method: 'POST',headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ name })    });

    if (!response.ok) {throw new Error('Failed to add item');    }

    const newItem = await response.json();

    try {
      const refreshResponse = await fetch('/api/items');

      if (!refreshResponse.ok) {
        throw new Error('Failed to refresh items');
      
      
      }

      const refreshedItems = await refreshResponse.json();

      if (refreshedItems.some(item => item.id === newItem.id)) {
        setItems(refreshedItems);
      } 
      
      else {setItems([...refreshedItems, newItem]);      }



    }
     catch {
      setItems(previousItems => [...previousItems,newItem]);    }
  }

  return (<div>
      <h1>Items</h1>

      {loading && <p>Loading...</p>}

      {error && <p>Error: {error}</p>}

      {!loading && !error && (<ItemList items={items} onSelect={setSelectedItem}/>)}

      <ItemDetail item={selectedItem} />

      <AddItemForm onAdd={addItem} />
    </div>  );
}