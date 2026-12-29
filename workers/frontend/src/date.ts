// UTC: frontmatter dates are midnight UTC and would show the previous month in Ecuador
export const monthYear = new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric', timeZone: 'UTC' })
