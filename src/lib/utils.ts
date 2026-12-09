export { cn } from "cn"

/** a name's initials, for an avatar without a photo: "Jane Citizen" → "JC" */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("")
