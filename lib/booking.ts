export const petTypeOptions = [
  { value: "dog", label: "狗狗" },
  { value: "cat", label: "猫咪" }
] as const;

export const petBreedOptions = {
  dog: ["泰迪", "比熊", "柯基", "柴犬", "金毛", "拉布拉多", "边牧", "博美"],
  cat: ["英短", "美短", "布偶", "暹罗", "缅因", "橘猫", "狸花猫", "波斯猫"]
} as const;

export const weightOptions = [
  { value: "small", label: "10kg 以下", extra: 0 },
  { value: "medium", label: "10-25kg", extra: 70 },
  { value: "large", label: "25kg 以上", extra: 150 }
] as const;

export const serviceOptions = [
  { value: "puppy", label: "幼宠适应洗护", base: 128 },
  { value: "bath", label: "标准香波浴", base: 158 },
  { value: "trim", label: "造型修剪", base: 238 },
  { value: "coat", label: "皮毛调理", base: 198 }
] as const;

export const timeOptions = [
  "10:00-12:00",
  "13:00-15:00",
  "15:30-17:30",
  "18:00-20:00"
] as const;

export type PetType = (typeof petTypeOptions)[number]["value"];
export type WeightRange = (typeof weightOptions)[number]["value"];
export type ServiceType = (typeof serviceOptions)[number]["value"];
export type TimeRange = (typeof timeOptions)[number];

export type BookingRequest = {
  petName?: string;
  phone: string;
  petType: PetType;
  petBreed?: string;
  weight: WeightRange;
  service: ServiceType;
  date: string;
  time: TimeRange;
  contact?: string;
  note?: string;
};

export type BookingSuccess = {
  ok: true;
  bookingId: string;
  estimate: number;
  estimateText: string;
  message: string;
};

export type BookingError = {
  ok: false;
  error: string;
  field?: keyof BookingRequest;
};

export type BookingResponse = BookingSuccess | BookingError;

const priceFormatter = new Intl.NumberFormat("zh-CN", {
  style: "currency",
  currency: "CNY",
  maximumFractionDigits: 0
});

export function formatPrice(value: number) {
  return priceFormatter.format(value);
}

export function calculateEstimate(input: {
  petType: PetType;
  weight: WeightRange;
  service: ServiceType;
}) {
  const service = serviceOptions.find((item) => item.value === input.service);
  const weight = weightOptions.find((item) => item.value === input.weight);
  const catExtra = input.petType === "cat" ? 80 : 0;

  return (service?.base ?? 0) + (weight?.extra ?? 0) + catExtra;
}

export function getServiceLabel(value: ServiceType) {
  return serviceOptions.find((item) => item.value === value)?.label ?? "";
}

export function isPetType(value: unknown): value is PetType {
  return petTypeOptions.some((item) => item.value === value);
}

export function isWeightRange(value: unknown): value is WeightRange {
  return weightOptions.some((item) => item.value === value);
}

export function isServiceType(value: unknown): value is ServiceType {
  return serviceOptions.some((item) => item.value === value);
}

export function isTimeRange(value: unknown): value is TimeRange {
  return timeOptions.some((item) => item === value);
}
