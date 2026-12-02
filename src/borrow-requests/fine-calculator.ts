export function calculateFine(dueDate: Date,returnDate: Date,ratePerDay: number): number {
  if (returnDate <= dueDate) {
    return 0;
  }

  const diff =returnDate.getTime() - dueDate.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return days * ratePerDay;
}