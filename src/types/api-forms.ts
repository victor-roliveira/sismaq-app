import { z } from 'zod';
import { formSchema as machineFormSchema } from '@/components/frota/machine-form';
import { formSchema as maintenanceFormSchema } from '@/components/manutencao/MaintenanceForm';
import { formSchema as fuelingFormSchema } from '@/components/abastecimento/FuelingForm';
import { formSchema as rentalFormSchema } from '@/components/alugueis/RentalForm';

// Este tipo utilitário transforma o *tipo inferido* de um esquema Zod,
// substituindo objetos Date por strings.
type ConvertDatesToStrings<T> = {
  [K in keyof T]: T[K] extends Date
    ? string
    : T[K] extends object
    ? ConvertDatesToStrings<T[K]>
    : T[K];
};

export type MachineApiFormData = ConvertDatesToStrings<z.infer<typeof machineFormSchema>>;
export type MaintenanceApiFormData = ConvertDatesToStrings<z.infer<typeof maintenanceFormSchema>>;
export type FuelingApiFormData = ConvertDatesToStrings<z.infer<typeof fuelingFormSchema>>;
export type RentalApiFormData = ConvertDatesToStrings<z.infer<typeof rentalFormSchema>>;