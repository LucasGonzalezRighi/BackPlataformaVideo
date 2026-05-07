import { Supplier } from './supplier.model';

export const getSuppliers = async () => {
  return await Supplier.find();
};
