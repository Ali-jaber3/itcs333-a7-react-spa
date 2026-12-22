export default function ItemDetail({ item }) {
  if (!item) {return null;  }

  return (<div>
      <h2>Item Details</h2>

      <p>Name: {item.name}</p>

      <p>Price: ${item.price}</p>
    </div>);
}