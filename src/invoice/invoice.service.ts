import { Invoice } from './invoice.model';

export const getInvoices = async () => {
  return await Invoice.find();
};
