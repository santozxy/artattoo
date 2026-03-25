type FirestoreDate = {
  toDate: () => Date;
};

function isFirestoreDate(value: unknown): value is FirestoreDate {
  return (
    !!value &&
    typeof value === "object" &&
    "toDate" in value &&
    typeof (value as FirestoreDate).toDate === "function"
  );
}

export function timestampToDate(value: unknown, fallback: Date | null = null) {
  if (isFirestoreDate(value)) {
    return value.toDate();
  }

  if (value instanceof Date) {
    return value;
  }

  return fallback;
}
