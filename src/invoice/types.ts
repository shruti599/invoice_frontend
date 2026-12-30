export interface InvoiceItem {
  itemId: number;
  name: string;
  price: number | string;
}

export interface InvoiceData {
  invoiceId: number;
  customerName: string;
  items: InvoiceItem[];
}
