export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC', year: 'numeric' })
}
