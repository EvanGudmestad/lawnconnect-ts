// What the boxes hold is text. What the API wants for two of them is a list.
// These helpers live apart from ProviderForm.tsx so that file exports only
// components (React Fast Refresh needs that).
export type ProviderFormValues = {
  name: string;
  email: string;
  phone: string;
  serviceAreaZipCodes: string;
  servicesOffered: string;
};

export const emptyProviderForm: ProviderFormValues = {
  name: "",
  email: "",
  phone: "",
  serviceAreaZipCodes: "",
  servicesOffered: "",
};

const splitList = (text: string) =>
  text
    .split(",")
    .map((s) => s.trim())
    .filter((s) => s !== "");

export function toDraft(values: ProviderFormValues): unknown {
  const phone = values.phone.trim();
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    ...(phone !== "" ? { phone } : {}),
    serviceAreaZipCodes: splitList(values.serviceAreaZipCodes),
    servicesOffered: splitList(values.servicesOffered),
  };
}

export function toFormValues(p: {
  name: string;
  email: string;
  phone?: string;
  serviceAreaZipCodes: string[];
  servicesOffered: string[];
}): ProviderFormValues {
  return {
    name: p.name,
    email: p.email,
    phone: p.phone ?? "",
    serviceAreaZipCodes: p.serviceAreaZipCodes.join(", "),
    servicesOffered: p.servicesOffered.join(", "),
  };
}
