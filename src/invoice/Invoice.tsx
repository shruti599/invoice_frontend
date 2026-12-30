import { useEffect, useState } from 'react';
import type { InvoiceData } from './types';
import './Invoice.css';

const INVOICE_API_URL = `${import.meta.env.VITE_API_BASE_URL}/invoices/1`;

function Invoice() {
  const [invoice, setInvoice] = useState<InvoiceData | null>(null);

  useEffect(() => {
    fetch(INVOICE_API_URL)
      .then(async (response) => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        return (await response.json()) as InvoiceData;
      })
      .then((data) => {
        console.log('API DATA:', data);
        setInvoice(data);
      })
      .catch((err: unknown) => {
        console.error('API ERROR:', err);
      });
  }, []);

  return (
    <>
      <h2>Invoice</h2>

      {invoice ? (
        <div>
          <p>
            <b>ID:</b> {invoice.invoiceId}
          </p>
          <p>
            <b>Customer:</b> {invoice.customerName}
          </p>

          <ul>
            {invoice.items.map((item) => (
              <li key={item.itemId}>
                {item.name} — ₹{item.price}
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <p>Loading invoice...</p>
      )}
    </>
  );
}

export default Invoice;
