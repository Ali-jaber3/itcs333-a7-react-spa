import { useState } from 'react';

export default function AddItemForm({ onAdd }) {
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!name.trim()) {
      setError('Name is required');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      await onAdd(name.trim());

      setName('');
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Add New Item</h2>

      <label htmlFor="name">Name</label>

      <input
        id="name"
        type="text"
        value={name}
        onChange={event => setName(event.target.value)}
      />

      <button type="submit" disabled={submitting}>
        {submitting ? 'Adding...' : 'Add Item'}
      </button>

      {error && <p>{error}</p>}
    </form>
  );
}