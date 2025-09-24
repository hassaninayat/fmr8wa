import { format } from "date-fns"

/**
 * Formats a date into a human-readable string.
 * @param date - The date to format.
 * @returns A formatted date string.
 */
export function formatDate(date: Date): string {
  return format(date, "MMMM dd, yyyy")
}

/**
 * Capitalizes the first letter of a given string.
 * @param str - The string to capitalize.
 * @returns The capitalized string.
 */
export function capitalizeFirstLetter(str: string): string {
  return str.charAt(0).toUpperCase() + str.slice(1)
}

/**
 * Truncates a string to the specified length and adds an ellipsis if needed.
 * @param str - The string to truncate.
 * @param maxLength - The maximum length of the returned string.
 * @returns The truncated string with an ellipsis if applicable.
 */
export function truncateString(str: string, maxLength: number): string {
  if (str.length <= maxLength) return str
  return str.slice(0, maxLength) + "..."
}

/**
 * Calculates the average rating from an array of numbers.
 * @param ratings - An array of numbers representing ratings.
 * @returns The average rating rounded to one decimal place.
 */
export function calculateAverageRating(ratings: number[]): number {
  const total = ratings.reduce((acc, rating) => acc + rating, 0)
  return parseFloat((total / ratings.length).toFixed(1))
}

/**
 * Formats a price to include a currency symbol.
 * @param price - The price number to format.
 * @param currency - The currency symbol to use.
 * @returns The formatted price string.
 */
export function formatPrice(price: number, currency: string = "$"): string {
  return `${currency}${price.toFixed(2)}`
}

/**
 * Filters out testimonials that do not meet a minimum rating threshold.
 * @param testimonials - An array of testimonial objects.
 * @param minRating - The minimum rating threshold.
 * @returns An array of testimonials with ratings above the threshold.
 */
export function filterTestimonialsByRating(
  testimonials: { rating: number; text: string; author: string }[],
  minRating: number
) {
  return testimonials.filter((testimonial) => testimonial.rating >= minRating)
}

export default {
  formatDate,
  capitalizeFirstLetter,
  truncateString,
  calculateAverageRating,
  formatPrice,
  filterTestimonialsByRating,
}