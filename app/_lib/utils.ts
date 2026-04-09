export const formatCurrency = (value: number) =>
  new Intl.NumberFormat("ar-EG", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(value);

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("ar-EG").format(value);

export const pickFirstValue = (
  value: string | string[] | undefined,
): string | undefined => {
  if (Array.isArray(value)) {
    return value[0];
  }

  return value;
};

export const buildPercentage = (current: number, previous?: number) => {
  if (!previous || previous <= current) {
    return 0;
  }

  return Math.round(((previous - current) / previous) * 100);
};

export const slugIncludesQuery = (value: string, query?: string) => {
  if (!query) {
    return true;
  }

  return value.toLocaleLowerCase("ar").includes(query.toLocaleLowerCase("ar"));
};

export const wait = (ms = 40) =>
  new Promise((resolve) => {
    setTimeout(resolve, ms);
  });

export const pexels = (id: number, width = 1400) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`;

export const absoluteSiteUrl = "https://alsaqour-store.example";
